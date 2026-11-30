# AccredTech OS — Framework Adaptation Model

*Companion to the [PRD](../PRD.md), §8. Status: draft v1.0, 27 Nov 2026.*

This document is the heart of the "framework-agnostic" claim. It defines the **Framework Pack**: a declarative, versioned description of any accreditation or excellence framework that the AccredTech OS engine can execute without framework-specific code. The three Egyptian case studies show the same schema expressing three very different frameworks:

- [NAQAAE — higher education](case-studies/naqaae.md): judgement-based standards, institutional + programme tracks, discipline reference standards (NARS).
- [GAHAR — hospital accreditation](case-studies/gahar.md): quantitative ratio scoring, deep hierarchy, hard-stop safety requirements, event-driven obligations.
- [Egypt Government Excellence Award](case-studies/egea.md): weighted pillars, maturity scoring of capabilities and results, competitive ranking instead of pass/fail.

---

## 1. What varies between frameworks (and what doesn't)

From analysing the three frameworks (and checking against well-known international ones), these are the dimensions that vary. Each one is a configurable part of the Pack.

| Dimension | Range of variation seen | Pack element |
|---|---|---|
| Hierarchy depth & labels | 2–5 levels; "Standard/Criterion/Indicator", "Section/Chapter/Standard/EOC", "Pillar/Criterion/Sub-criterion" | `structure.levels` |
| Parallel tracks | Institutional vs. programme (NAQAAE); hospital vs. PHC (GAHAR); categories (EGEA) | `scopes` |
| Applicability | By facility type, service, programme discipline, category | `applicability` expressions |
| Evidence expectations | Documents, records, KPIs, interviews, observation, tracers | `evidence_specs`, `survey_methods` |
| Lookback / recency | Months of demonstrated compliance before survey | `lifecycle.lookback` |
| Item scoring | Ratio thresholds; ordinal levels; maturity rubrics; points | `scoring.item` strategy |
| Aggregation | Average; weighted sum; min-of; count of failures | `scoring.aggregate` |
| Hard stops | "Any GSR not met → reject" | `decision_rules` with `hard_stop` |
| Outcomes | Pass/fail; tiered/conditional; ranked award | `decision_rules.outcomes` |
| Validity & monitoring | 1–5 years; conditional re-survey; annual cycle | `lifecycle.validity`, `post_decision` |
| Event obligations | Incident reporting, change notification | `obligations` |
| Submissions | Self-study template; application form | `submission_templates` |
| Reference standards | Discipline benchmarks (NARS) attached to programmes | `reference_sets` |
| Language | Arabic, English, both | `locale` |

**What doesn't vary:** there is always a set of requirements, evidence that supports them, a way to judge each requirement, a way to roll judgements up, a rule that produces an outcome, and a cycle that repeats. That invariant is the engine.

---

## 2. Pack anatomy

```
pack/
├── pack.yaml                # identity, version, publisher, licence, locale
├── structure.yaml           # level definitions and node tree (or nodes/*.yaml)
├── scopes.yaml              # tracks such as institutional / programme / facility type
├── requirements/            # one file per top-level node (chapter, domain, pillar)
├── evidence_specs.yaml      # reusable evidence types and survey methods
├── scoring.yaml             # item strategy + aggregation + weights
├── decisions.yaml           # ordered decision rules and outcomes
├── lifecycle.yaml           # stages, lookback, validity, post-decision obligations
├── obligations.yaml         # event-driven duties with deadlines
├── submissions/             # templates for self-study / applications
├── reference_sets/          # e.g. NARS per discipline
├── crosswalks/              # mappings to other packs / common control library
└── tests/                   # fixtures: given item levels → expected outcome
```

### 2.1 `pack.yaml`

```yaml
id: gahar.hospital
version: 2025.2
title: { en: "GAHAR Hospital Accreditation Standards", ar: "معايير اعتماد المستشفيات" }
publisher: General Authority for Healthcare Accreditation and Regulation (Egypt)
source_documents:
  - ref: S7
    edition: "2025 (2nd edition)"
licence:
  text_included: false          # tenant loads licensed text; pack ships structure + rules
locale: [ar, en]
engine_min_version: 1.0
```

### 2.2 `structure.yaml`

```yaml
levels:
  - { key: section,  label: { en: Section,  ar: قسم } }
  - { key: chapter,  label: { en: Chapter,  ar: فصل },  code_pattern: "^[A-Z]{3}$" }
  - { key: standard, label: { en: Standard, ar: معيار }, code_pattern: "^[A-Z]{3}\\.\\d{2}$" }
  - { key: eoc,      label: { en: Evidence of Compliance, ar: دليل الامتثال }, scorable: true }
tags:
  - key: gsr           # cross-cutting set, does not change the tree
    label: { en: GAHAR Safety Requirement }
```

A node is generic:

```yaml
node:
  code: IPC.05
  level: standard
  parent: IPC
  title: {...}
  statement: {...}
  intent: { normative: {...}, informative: {...} }
  keywords: [...]
  tags: [gsr]                  # optional
  applicability: "facility.type != 'day_care'"
  evidence_specs: [policy, audit_record, observation, staff_interview]
  children: [IPC.05.1, IPC.05.2, ...]
```

---

## 3. The scoring DSL

Scoring is split into **item strategies** (how a scorable node is judged) and **aggregation** (how judgements roll up). Both are declarative and executed by the deterministic engine.

### 3.1 Item strategies (built-in, extensible)

| Strategy | Use | Parameters |
|---|---|---|
| `ratio_threshold` | Item is judged from a measured compliance ratio (e.g. sampled records) | bands: `[{min: 0.8, level: met, points: 2}, {min: 0.5, level: partial, points: 1}, {min: 0, level: not_met, points: 0}]` |
| `ordinal` | Assessor picks a level from a fixed scale | levels with points |
| `rubric` | Level chosen against descriptors per level (maturity) | levels × descriptors, points or % |
| `binary` | Yes/no requirement (prerequisites, licences) | — |
| `judgement` | Holistic panel judgement with structured rationale, no numeric score | allowed outcomes |
| `kpi_target` | Result vs. target and trend | target, tolerance, trend window |

### 3.2 Aggregation

```yaml
aggregate:
  standard: { fn: mean, of: eoc.points, normalise_to: percent, exclude: not_applicable }
  chapter:  { fn: mean, of: standard.percent }
  overall:  { fn: mean, of: chapter.percent }
```

Supported functions: `mean`, `weighted_mean`, `sum`, `min`, `min_level` (worst ordinal level among children), `count_where`, `percent_where`, `for_all`, `any`. Weights can be declared at any level and validated to sum to 100%.

### 3.3 Decision rules

Decision rules are ordered; the first matching rule wins. Each rule is a boolean expression over aggregates, counts and tags.

```yaml
outcomes:
  - id: accredited
  - id: conditional
  - id: rejected

rules:
  - id: hard-stop-safety
    when: count_where(tag == 'gsr' and level == 'not_met') > 0
    outcome: rejected
    hard_stop: true
    explain: "Any GSR scored Not met prevents accreditation."
  - id: full
    when: overall >= 80 and min(chapter.percent) >= 70
    outcome: accredited
    validity: P3Y
```

The engine produces an **explanation trace** for every decision: which rule fired, which values satisfied it, and which nodes contributed most. This trace is what the dashboard calls the *binding constraint*.

### 3.4 Tests in the Pack

Every Pack ships fixtures (`tests/*.yaml`) that assert outcomes for known inputs. The validator runs them on publish and they double as regression tests when the engine changes.

```yaml
- name: one GSR not met overrides high overall
  given: { overall: 91, chapters_min: 85, gsr_not_met: 1 }
  expect: rejected
```

---

## 4. Lifecycle and obligations

```yaml
lifecycle:
  stages: [eligibility, application, self_assessment, document_review, site_visit, decision, appeal, monitoring]
  lookback:
    initial: P4M          # e.g. GAHAR hospital initial survey
    renewal: since_last_decision
  validity_from_rule: true
  appeal_window: P15D
  post_decision:
    - when: outcome == 'conditional'
      action: corrective_action_plan
      due: P60D
```

```yaml
obligations:
  - id: sentinel-event
    trigger: event.type == 'sentinel_event'
    steps:
      - notify_regulator: { due: PT48H }
      - root_cause_analysis: { due: P45D }
```

---

## 5. Crosswalks and the common control library

Crosswalks connect requirements across Packs, either directly or through a tenant's (or AccredTech's shared) **common control library** — a neutral catalogue of institutional practices such as "Document control", "Staff competency assessment", "Complaints management", "Strategic planning and KPI review", "Infection prevention programme".

```yaml
crosswalk:
  from: gahar.hospital@2025.2
  to: control-library@1.0
  mappings:
    - { from: "WFM.*", to: CTRL-HR-COMPETENCY,     strength: partial }
    - { from: "QPI.*", to: CTRL-QUALITY-PROGRAMME, strength: full }
    - { from: "PCC.*", to: CTRL-COMPLAINTS,        strength: full, note: "complaints-related standards only" }
```

**Why route through controls:** with N frameworks, direct crosswalks grow as N². Routing through a control library grows as N. It also matches how institutions actually work: they run one complaints process, not one per regulator.

Example of reuse in a university hospital campus:

| Control | NAQAAE (Faculty of Medicine) | GAHAR (University Hospital) | EGEA (University as government entity) |
|---|---|---|---|
| Strategic plan & KPI review | Governance / institutional effectiveness | Organisation Governance & Management | Vision Achievement / Enablers |
| Staff development & competency | Staffing / faculty development | Workforce Management | Enablers (human capital) |
| Stakeholder feedback & complaints | Student and stakeholder feedback | Patient-Centeredness Culture | Service quality (citizen satisfaction) |
| Quality management system | Internal quality assurance | Quality & Performance Improvement | Enablers / innovation management |
| Information management | Learning resources / information systems | Information Management & Technology | Digital / smart government services |

*(Mappings are illustrative at chapter/domain level; production crosswalks are authored at requirement level and reviewed by domain experts.)*

---

## 6. Framework onboarding playbook

| Step | Owner | Tooling | Output |
|---|---|---|---|
| 1. Source acquisition & licence check | Pack Author | — | Source docs, licence terms |
| 2. Automated ingestion | Framework Ingestion Agent | Layout parser, LLM extraction | Draft Pack + unresolved list |
| 3. Structure & requirement review | Pack Author (domain expert) | Pack Studio side-by-side with source | Reviewed nodes |
| 4. Scoring & decision rules | Two reviewers | DSL editor, fixtures | Verified rules + tests |
| 5. Crosswalk to control library | Pack Author + Librarian agent suggestions | Crosswalk editor | Crosswalk file |
| 6. Golden set creation | 2+ experienced assessors | Labelling tool | 200+ requirement–evidence pairs |
| 7. Validation & publish | Platform | Validator, tests | Signed Pack version |
| 8. Edition maintenance | Change Watch + Pack Author | Diff tool | New version + tenant impact reports |

Target: ≤10 working days from step 1 to step 7 for a framework of GAHAR hospital size.

---

## 7. Extensibility

- **New item strategies** are added as engine plugins with a schema and test kit (e.g. a future "risk-weighted" strategy).
- **Tenant overlays** add internal requirements, stricter thresholds or extra evidence specs without forking the Pack; overlays are re-applied on Pack upgrades with conflict reports.
- **Partner Packs** (V2): consultancies and associations author Packs in Pack Studio and publish to a marketplace after validation and licence checks.
