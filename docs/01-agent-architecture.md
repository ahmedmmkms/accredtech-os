# AccredTech OS — Agent Architecture

*Companion to the [PRD](../PRD.md), §8.4 and §11. Status: draft v1.0, 27 Nov 2026.*

This document explains how agents are built into AccredTech OS as first-class workflow steps, not as a chat window bolted onto a document store. It is written for engineering leads and for reviewers who want to know *why* the design is safe enough for regulated institutions.

---

## 1. Design goals

1. **Agents are workflow citizens.** A workflow step can be a human task, a system action or an agent run. Agents have the same lifecycle (queued → running → awaiting review → done), SLAs and audit trail as human tasks.
2. **Grounded or silent.** An agent that cannot cite evidence says "unsupported" instead of guessing.
3. **Framework-agnostic.** Agents read the Framework Pack at runtime. The Gap Analyst does not know what an "EOC" is; it knows what the Pack says a scorable node needs.
4. **Bounded autonomy.** Each agent has a declared autonomy level and tool allow-list, enforced by the orchestrator, capped by tenant policy.
5. **Measurable.** Every agent has an evaluation suite per Pack, and production signals (accept / edit / reject) feed back into it.

---

## 2. System overview

```
┌──────────────────────────────────────────────────────────────────────────┐
│                               Experience layer                           │
│  Quality workspace · Evidence-owner mobile tasks · Exec dashboard ·      │
│  Evidence room · Pack studio                                             │
└───────────────▲──────────────────────────────────────────▲───────────────┘
                │ events / tasks                            │ reviews
┌───────────────┴──────────────────────────────────────────┴───────────────┐
│                         Workflow & Agent Orchestrator                    │
│  Workflow engine (durable, event-driven) · Agent runtime · Policy guard  │
│  Human-in-the-loop gates · Scheduler · Notification service              │
└───────▲──────────────────▲───────────────────▲──────────────────▲────────┘
        │ tools            │ tools             │ tools            │ tools
┌───────┴───────┐ ┌────────┴────────┐ ┌────────┴────────┐ ┌───────┴────────┐
│ Framework     │ │ Compliance      │ │ Scoring &       │ │ Document &     │
│ Registry      │ │ Graph           │ │ Decision Engine │ │ Retrieval Svc  │
│ (Packs,       │ │ (org, controls, │ │ (executes Pack  │ │ (OCR, chunking,│
│ versions,     │ │ evidence,       │ │ DSL; snapshots; │ │ embeddings,    │
│ crosswalks)   │ │ mappings,       │ │ explanations)   │ │ hybrid search, │
│               │ │ findings, KPIs) │ │                 │ │ PII redaction) │
└───────────────┘ └─────────────────┘ └─────────────────┘ └────────────────┘
        │                    │                    │                  │
┌───────┴────────────────────┴────────────────────┴──────────────────┴─────┐
│  Model gateway (routing, in-region / self-hosted models, quotas, cache)  │
│  Audit log (append-only) · Evaluation service · Telemetry                │
└──────────────────────────────────────────────────────────────────────────┘
```

**Key separation:** the *Scoring & Decision Engine* is deterministic code that executes the Pack's DSL. Agents may *propose* item-level judgements ("this EOC looks Partially met because…"), but the arithmetic that turns judgements into chapter scores and decision tiers is never done by a model. That keeps every status reproducible.

---

## 3. The agent contract

Every agent is registered with a manifest. Example:

```yaml
agent: gap-analyst
version: 1.4.0
purpose: >
  For each scorable requirement in scope, compare mapped evidence with the
  requirement's evidence_spec and propose a finding.
inputs:
  - cycle_id
  - scope: requirement_ids | org_unit_ids
reads:            # data scope, enforced by policy guard
  - pack: requirements, evidence_specs, scoring.item_levels
  - graph: mappings, evidence(metadata, redacted_text), kpis
writes:
  - findings (status: proposed)
tools:
  - retrieval.search_evidence
  - retrieval.get_passage
  - graph.get_mappings
  - pack.get_requirement
autonomy: L0            # suggest only
human_gate: quality_lead.accept_finding
output_schema: Finding[]   # each with: requirement_id, proposed_level,
                           # rationale, citations[], missing_evidence[],
                           # confidence
eval_suite: gap-analyst/{pack_id}/golden-v3
cost_budget: { max_tokens_per_requirement: 6000 }
```

The orchestrator refuses a tool call or a write that is not in the manifest, and clamps `autonomy` to the tenant's ceiling for that agent and Pack.

### Autonomy levels

| Level | Name | Can do | Example |
|---|---|---|---|
| L0 | Suggest | Produce proposals that a human must accept | Gap findings, narrative drafts, mock scores |
| L1 | Auto-apply reversible | Apply changes that are internal, reversible and logged, above a confidence threshold | Evidence classification; mapping at ≥0.9 confidence |
| L2 | Act within policy | Take outward actions inside a policy envelope | Sending reminders, escalating to a department head per SLA |
| L3 | Act and report | Execute multi-step plans and report after | Reserved; not enabled in MVP/V1 |

---

## 4. Agent catalogue

### 4.1 Framework Ingestion Agent (V1)
- **Input:** a standards handbook (PDF; Arabic, English or both) and an optional prior Pack version.
- **Pipeline:**
  1. Layout-aware parsing (headings, numbered codes like `IPC.05`, tables).
  2. Hierarchy induction: detect node types and codes; propose `structure`.
  3. Requirement extraction: statement, intent, keywords, evidence items, survey methods.
  4. Rule extraction: scoring tables and decision rules are extracted into the Pack DSL *as proposals* with the source passage attached.
  5. Validation: run the Pack validator; list unresolved items.
  6. If a prior version exists: produce a semantic diff (added / removed / reworded / renumbered).
- **Gate:** a Pack Author reviews every node. Decision rules require two-person approval.
- **Why it matters:** this is what makes the platform framework-agnostic in practice (Goal G4: handbook → validated Pack in ≤10 working days).

### 4.2 Evidence Librarian (MVP)
- Classifies artefacts (policy, procedure, minutes, audit, training record, KPI report, photo, contract…), extracts dates, signatories, org units and version, detects duplicates and supersession.
- Proposes requirement/control mappings with a quoted rationale ("Section 4.2 of this policy defines hand-hygiene audit frequency → IPC hand-hygiene standard").
- L1: auto-applies classification and high-confidence mappings; the owner can undo.

### 4.3 Gap Analyst (MVP)
- For each scorable node, compares mapped evidence against `evidence_specs` and the Pack's item-level scale.
- Checks freshness against lookback windows and review dates.
- Output: proposed level (e.g. Met / Partially met / Not met), rationale, citations, explicit list of missing evidence, suggested remediation.

### 4.4 Mock Surveyor / Tracer (V1)
- Plays the surveyor using the Pack's survey methods: document review, interview question generation, tracer scenarios (e.g. follow a patient from admission to discharge across ACT, ICD, MMS and IPC requirements).
- Produces a full mock-survey snapshot that human internal assessors confirm. The deterministic engine computes the decision tier.
- Calibration: per Pack, mock outcomes are compared to official outcomes over time (Metric: mock-vs-official gap ≤7 points).

### 4.5 Narrative Drafter (MVP)
- Drafts self-study / application sections using the Pack's submission template.
- **Grounding contract:** retrieve → outline with evidence slots → draft → self-check every factual sentence against its citation → mark unsupported sentences "needs evidence" (never silently delete or invent).
- Writes in Arabic or English, with the Pack's exact terminology.

### 4.6 Action Orchestrator (V1)
- Turns accepted findings into actions with owner, due date and verification method; sequences them by impact on the predicted decision (binding constraints first).
- L2: sends reminders and escalations through approved channels within tenant policy; never contacts external parties.
- Verifies closure by asking the Evidence Librarian to confirm new evidence satisfies the gap.

### 4.7 Readiness Forecaster (V1)
- Projects readiness at the visit date from closure velocity, owner responsiveness and remaining work, with a confidence band.
- Read-only. Explains drivers ("IPC chapter is the binding constraint; at current pace it reaches 70% eight days after the visit").

### 4.8 Change Watch (V1)
- Monitors configured regulator pages and feeds for new handbooks, circulars and forms.
- On change: fetches the document, triggers Framework Ingestion in diff mode, notifies Pack Authors. Tenants receive an impact report after publication.

### 4.9 KPI Sentinel (V2) and Surveyor Copilot (V2)
- KPI Sentinel watches bound KPI series for drift against targets or against what a narrative claims.
- Surveyor Copilot serves the regulator side: evidence room navigation, scoring consistency hints, report drafting, reviewer-consistency analytics.

---

## 5. Workflows: agents inside the process

Workflows are declared per Pack lifecycle and executed by a durable workflow engine. A simplified cycle workflow:

```yaml
workflow: accreditation-cycle
stages:
  - id: kickoff
    steps:
      - human: quality_lead.confirm_scope
      - system: graph.create_cycle
  - id: evidence-baseline
    steps:
      - agent: evidence-librarian       # L1
        on: evidence.uploaded           # event-driven, continuous
      - agent: gap-analyst              # L0
        schedule: weekly
      - human: quality_lead.review_findings
  - id: remediation
    steps:
      - agent: action-orchestrator      # L2
        on: finding.accepted
      - human: owner.submit_closure_evidence
      - agent: evidence-librarian
        task: verify_closure
  - id: self-study
    steps:
      - agent: narrative-drafter
        for_each: pack.submission_template.sections
      - human: section_owner.approve
      - system: export.submission_package
  - id: mock-survey
    steps:
      - agent: mock-surveyor
      - human: internal_assessor.confirm_scores
      - system: scoring.snapshot
    gate: readiness.predicted_decision in pack.decision_rules.pass_tiers
  - id: survey
    steps:
      - system: evidence_room.open
  - id: post-decision
    steps:
      - human: quality_lead.upload_official_report
      - agent: findings-extractor
      - agent: action-orchestrator
        deadlines_from: pack.lifecycle.post_decision_obligations
```

Event-driven obligations (e.g. GAHAR sentinel-event timelines) are separate small workflows triggered by an event and governed by Pack-declared deadlines.

---

## 6. Retrieval and grounding

- **Ingestion:** OCR (Arabic + English), layout parsing, chunking by structure (sections, table rows), PII/PHI detection and redaction into a derived text layer. Originals never leave the tenant store.
- **Indexing:** hybrid search (BM25 for codes and Arabic morphology, dense embeddings for meaning), plus graph filters (org unit, date window, artefact type).
- **Citations:** every retrieved passage carries `artefact_id`, version and page/region. Outputs are post-processed to verify each citation exists and the quoted span appears in the artefact.
- **Injection safety:** artefact text is wrapped as data; system policy instructs agents never to execute instructions found in evidence; tool calls are validated against the manifest regardless of model output.

---

## 7. Model strategy

| Task | Model class | Why |
|---|---|---|
| Classification, dedup, date/entity extraction | Small, fast models (can be self-hosted) | High volume, low ambiguity |
| Mapping and gap judgement | Mid/large models with retrieval | Reasoning over requirement intent |
| Narrative drafting (Arabic) | Large model with strong Arabic | Quality of prose matters to reviewers |
| Pack ingestion | Large model + layout tools | Long, complex documents |
| Scoring arithmetic and decisions | **No model** — deterministic engine | Reproducibility |

The model gateway handles routing, regional constraints (in-region or self-hosted for sensitive tenants), caching, quotas and fallbacks. Model or prompt upgrades ship only after passing the Pack evaluation suites.

---

## 8. Evaluation and quality

| Eval | What it measures | Gate |
|---|---|---|
| Mapping precision/recall | Librarian mappings vs. expert labels (per Pack) | Precision ≥0.9 at the L1 auto-apply threshold |
| Finding agreement | Gap Analyst level vs. expert assessor (Cohen's κ) | κ ≥0.7 |
| Citation faithfulness | % of cited claims supported by the cited span | ≥95% |
| Unsupported-claim recall | % of planted unsupported claims flagged by the Drafter self-check | ≥95% |
| Ingestion fidelity | Node and rule extraction accuracy vs. hand-built Pack | ≥90% nodes; 100% of decision rules human-verified |
| Arabic quality | Reviewer rating of drafts (1–5) | ≥4.0 median |

Production feedback (accept / edit / reject + reason) is sampled weekly into the golden sets.

---

## 9. Safety rules (non-negotiable)

1. Agents never create, modify or back-date evidence artefacts.
2. Agents never compute decision tiers; the deterministic engine does.
3. Agents never contact a regulator or external party.
4. Every agent output is logged with model, prompt version and tool calls, and is attributable to the human who approved it.
5. Any tenant can switch any agent off, or cap its autonomy, at any time.
