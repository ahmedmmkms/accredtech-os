# AccredTech OS — Product Requirements Document

**An AI-native operating system for accreditation, quality and institutional excellence**

| | |
|---|---|
| **Document owner** | Ahmed (Product) |
| **Status** | Draft v1.0 for review |
| **Last updated** | 27 November 2026 (v1.1: research gaps closed for GAHAR decision rules, EGEA weights, NAQAAE standards) |
| **Audience** | Founding team, design partners, engineering leads, investors |
| **Companion docs** | [Agent architecture](docs/01-agent-architecture.md) · [Framework adaptation model](docs/02-framework-adaptation-model.md) · [Case studies](docs/case-studies/) · [Sources](docs/research-sources.md) |

> **Portfolio note.** This is a concept PRD written as a product-management showcase. AccredTech OS is not a shipping product. Egyptian frameworks (NAQAAE, GAHAR, the Egypt Government Excellence Award) are used as real, researched examples; facts about them are cited to public sources in [research-sources.md](docs/research-sources.md) (`[S#]`). Where a source was ambiguous or could not be verified, the doc says so. Nothing here represents those bodies.

---

## Table of contents

1. [TL;DR](#1-tldr)
2. [Problem](#2-problem)
3. [Why now](#3-why-now)
4. [Market context](#4-market-context)
5. [Users and personas](#5-users-and-personas)
6. [Product vision and principles](#6-product-vision-and-principles)
7. [Goals, non-goals and success metrics](#7-goals-non-goals-and-success-metrics)
8. [The core idea: frameworks as data, agents as workflows](#8-the-core-idea-frameworks-as-data-agents-as-workflows)
9. [Scope: MVP, V1, V2](#9-scope-mvp-v1-v2)
10. [Functional requirements](#10-functional-requirements)
11. [Agent requirements](#11-agent-requirements)
12. [Non-functional requirements](#12-non-functional-requirements)
13. [Key user journeys](#13-key-user-journeys)
14. [Go-to-market and packaging](#14-go-to-market-and-packaging)
15. [Roadmap](#15-roadmap)
16. [Risks and mitigations](#16-risks-and-mitigations)
17. [Open questions](#17-open-questions)
18. [Appendix: glossary](#18-appendix-glossary)

---

## 1. TL;DR

Every regulated institution in Egypt (and most of the world) lives inside an **accreditation cycle**: read a standards handbook, map it to the organisation, gather evidence, write a self-study, survive a site visit, fix the findings, and do it all again in 1–5 years. Today this runs on shared drives, Excel trackers, WhatsApp groups and a few heroic quality officers.

**AccredTech OS** turns that cycle into software with three moves:

1. **Frameworks are data, not code.** Any accreditation or excellence framework (NAQAAE, GAHAR, an excellence award, ISO, JCI, ABET) is loaded as a versioned **Framework Pack**: its hierarchy, evidence expectations, scoring math and decision rules. One platform, many frameworks, no custom build per regulator.
2. **One compliance graph per institution.** Evidence, policies, KPIs, owners and actions live once and are mapped to many requirements across many frameworks. A hospital's infection-control policy satisfies GAHAR IPC standards *and* the hospital's excellence-award "enablers" without being uploaded twice.
3. **Agents are first-class workflow steps.** Specialised AI agents ingest new frameworks, classify and map evidence, run mock surveys, draft self-study narratives grounded in real evidence, chase owners, and forecast readiness — always with citations and a human approval gate where it matters.

**Beachhead:** Egypt, where three large, mandatory-or-quasi-mandatory programmes overlap: NAQAAE in education, GAHAR in healthcare (now on the critical path of the Universal Health Insurance rollout), and the Egypt Government Excellence Award across ministries, governorates and authorities.

**North-star metric:** *Time-to-Ready* — median days from cycle kick-off to a mock-survey score at or above the framework's accreditation threshold.

---

## 2. Problem

### 2.1 The job to be done

> "When our accreditation (or re-accreditation) is coming up, help us know exactly where we stand against every requirement, prove it with evidence a surveyor will accept, and close the gaps in time — without stopping the real work of teaching, treating patients or serving citizens."

### 2.2 What breaks today

| Pain | What it looks like on the ground | Cost |
|---|---|---|
| **Framework interpretation is manual** | A new standards edition (e.g. GAHAR's 2025 hospital handbook with 16 chapters and 29 GAHAR Safety Requirements [S7]) is read, re-typed into Excel and argued over by committee. | Weeks of senior-staff time per edition; inconsistent interpretations across departments. |
| **Evidence is scattered and duplicated** | Policies in SharePoint, minutes in email, KPIs in a HIS/SIS export, photos on phones. The same document is attached 6 times for 6 standards — and 4 copies are stale. | Surveyors reject outdated evidence; quality teams cannot answer "where is the proof for X?" quickly. |
| **Readiness is a feeling, not a number** | Leadership asks "are we ready?" and gets an opinion. Scoring rules (e.g. GAHAR's 80% / 50% thresholds per evidence-of-compliance item [S7]) are applied by hand once, just before the visit. | Surprises at survey time; conditional accreditation; lost revenue or eligibility. |
| **Self-study writing is a bottleneck** | NAQAAE self-assessments and excellence-award submissions are long narrative documents, usually in Arabic, written by a handful of people the month before the deadline. | Narratives drift from evidence; quality depends on who wrote it. |
| **Findings don't close the loop** | Site-visit findings and improvement plans go into a PDF and are rarely tracked to closure. NAQAAE's own 2026 external review flagged the need for "systematic follow-up of institutional improvement plans" at sector level [S1]. | The next cycle starts from zero. |
| **Every framework is a separate silo** | A university hospital faces NAQAAE (faculty of medicine), GAHAR (hospital) and the excellence award (university as a government entity). Three teams, three trackers, overlapping evidence. | Duplicate effort; no single view for the president or CEO. |
| **Existing tools are framework-specific and pre-AI** | Accreditation software in the market tends to be built for one sector or one regulator, and stores documents rather than reasoning over them. | Institutions buy (or build) a new tool for every framework, or give up and use Excel. |

### 2.3 Root cause

The underlying structure of every framework is the same — *requirements → evidence → scoring → decision → improvement* — but tools hard-code the specific content of one framework. And the hardest work (reading, mapping, judging, writing) is language work that, until recently, software could not do.

---

## 3. Why now

1. **Accreditation is becoming a gate to money, not a badge.** In Egyptian healthcare, the Universal Health Insurance System (UHIS, Law No. 2 of 2018) separates financing, provision and quality regulation, with GAHAR as the quality regulator [S10]. GAHAR ran field surveys of **368 facilities** in phase-2 governorates to assess readiness before they join the system [S10], and phase 2 targets about **70 hospitals** and over 12 million citizens [S12]. In the Canal Region, **131 of 157** UHIS facilities are already accredited under GAHAR standards [S10]. Readiness at scale is now a national programme problem.
2. **Regulators are digitising.** GAHAR runs applications through an e-portal [S7]; the Egypt Government Excellence Award moved to a fully electronic submission and assessment platform [S14] and its 2026 cycle takes applications electronically [S13]; NAQAAE publishes standards and decisions on its platforms and is investing in "digitalization and innovation" as one of seven pillars of its 2025–2030 strategy [S1]. When the regulator side is digital, the institution side becomes the bottleneck.
3. **Frameworks keep changing.** GAHAR issued 2025 editions of its hospital handbook and provisional PHC standards [S7][S8]; NAQAAE revised programme standards in 2022 [S6]; the excellence award revised its criteria for its fifth cycle in 2026 and runs about 15 categories [S13]. Change management is now continuous.
4. **LLMs can finally do the language work** — read an Arabic standards PDF, classify a scanned policy, compare it to a requirement, and draft a narrative with citations — at a cost that makes sense for a public-sector budget, *if* the product is designed around grounding, review and audit trails.

---

## 4. Market context

### 4.1 Egypt: the beachhead

| Segment | Regulator / framework | Addressable units (indicative) | Driver |
|---|---|---|---|
| **Higher education** | NAQAAE institutional and programme accreditation; renewable 5-year cycle [S1] | 28 public universities, 10 technological universities, 68 private/national/international universities, 172 private higher institutes (2024/25, CAPMAS via WENR) [S3]; about 3.8M HE students (2023/24) [S1] | Accreditation is reported as mandatory for private HEIs and voluntary-but-incentivised for public ones [S1, summary-level]. Market signal: universities publicise "first accredited" milestones (e.g. Future University, 2024 [S4]; Mansoura University [S5]). |
| **Medical education** | NAQAAE holds WFME recognition until April 2029 [S2] | Faculties of medicine | International recognition of Egyptian medical graduates depends on recognised accreditation. |
| **Pre-university education** | NAQAAE school accreditation (self-assessment tools published) [S6] | Tens of thousands of schools (long tail; V2+) | Volume, low ARPU; platform play rather than direct sales. |
| **Healthcare** | GAHAR hospital, PHC and other standards; ISQua-accredited per secondary sources [S9] | Phase-1 UHIS network alone: 328 facilities (285 primary care, 43 hospitals) [S12]; phase 2: 368 surveyed facilities, ~70 hospitals [S10][S12]; plus private, military, university and NGO hospitals | UHIS contracting and expansion governorate by governorate; GAHAR runs hundreds of technical-support visits a year (799 in FY2025/26) [S10]. |
| **Government** | Egypt Government Excellence Award (Ministry of Planning), 5th cycle in 2026 [S13] | Long-term target universe: 33 ministries, 63 economic authorities, 107 service authorities, 27 governorates, 27 universities [S14] | Participation in selected categories was made mandatory by a 2019 ministerial decree [S14]. |

**Overlap is the wedge.** University hospitals and faculties of medicine sit under NAQAAE *and* GAHAR; public universities and health directorates also compete in the excellence award (health directorates were added as a category in 2026 [S13]). One institution, three frameworks, one evidence base.

### 4.2 Global context

- Analyst estimates of the "accreditation management software" market vary by an order of magnitude depending on definition: one puts it at about **USD 2.1B in 2024, growing ~7.6% a year to 2035** [S20]; another at **USD 121.7M in 2024, rising to ~USD 319M by 2031** [S21]. *PM read:* the category is poorly defined and fragmented, which is consistent with an opportunity for a horizontal platform, but these figures should not be used for bottoms-up sizing.
- Adjacent categories are larger and better defined: governance, risk and compliance (GRC), quality management systems (QMS) in healthcare, and higher-education assessment platforms. The most useful analogy is **compliance automation for security frameworks** (SOC 2 / ISO 27001 tools), which proved that a "frameworks as data + continuous evidence + crosswalks" model can build a large business. AccredTech OS applies that model to institutional accreditation, where the evidence is messier, more narrative, and more Arabic.

### 4.3 Sizing approach (bottoms-up, Egypt, to be validated)

Rather than quote unverified totals, the business case uses a unit model to be filled in with design partners:

```
SAM_Egypt = Σ_segment ( #institutions × attach_rate × ACV_segment )
```

| Segment | Units (from §4.1) | Year-3 attach assumption | ACV assumption | Notes |
|---|---|---|---|---|
| Private/national universities | 68 | 30% | Institution tier | Mandatory accreditation, budget owner exists |
| Public universities | 28 | 20% | Institution tier, procured | Often via ministry-level deals |
| Hospitals (UHIS + private) | Hundreds | 15% | Facility tier | Sell to networks (e.g. a healthcare authority) not single hospitals |
| PHC units | Thousands | Network licence | Per-unit, low | Only via authority-level contracts |
| Government entities (EGEA) | ~257 targeted [S14] | 15% | Entity tier | Procured centrally or per ministry |

*All attach and ACV numbers are placeholders for discovery, not claims.*

### 4.4 Competitive landscape (by archetype)

| Archetype | Strength | Gap AccredTech OS exploits |
|---|---|---|
| Sector-specific accreditation tools (higher-ed outcomes/assessment suites; hospital policy and survey-readiness tools) | Deep fit for one sector, often US-centric | Hard-coded to one framework family; weak Arabic/RTL; not agentic |
| Enterprise GRC / QMS suites | Configurable, auditable | Heavy implementation; no knowledge of NAQAAE/GAHAR/EGEA; consultants needed to model frameworks |
| Local quality consultancies + Excel | Trusted relationships, Arabic, regulator know-how | Do not scale; knowledge leaves with the consultant. *Partner, don't fight:* consultancies become Framework Pack authors and implementation partners. |
| Regulator portals (e.g. GAHAR e-portal) | Official submission channel | Built for the regulator's workflow, not the institution's preparation. *Integrate, don't replace.* |
| Generic AI chat assistants | Cheap, flexible | No framework model, no evidence graph, no audit trail, data-residency concerns |

---

## 5. Users and personas

Personas are composites built from the public process documents of the three frameworks. They need validation through discovery interviews (see §17).

### P1 — Institutional Quality Director (primary buyer and daily user)
*"Dr. Mona", Director of the Quality Assurance Unit at a private university*
- Owns the NAQAAE institutional self-study and supports 20+ programme accreditations, each aligned to National Academic Reference Standards (NARS) for its discipline [S1].
- Team of 3–6; relies on faculty "quality coordinators" who have day jobs.
- **Needs:** one live view of every programme's readiness; a self-study draft that is consistent and evidence-backed; proof of follow-up on improvement plans.
- **Fears:** a conditional decision because a narrative claim had no evidence behind it.

### P2 — Hospital Quality & Patient Safety Manager
*"Dr. Karim", Quality Manager at a 200-bed hospital entering UHIS*
- Prepares for a GAHAR survey: 16 chapters, scored per Evidence of Compliance (EOC), with GAHAR Safety Requirements (GSRs) that can block accreditation on their own [S7].
- Must also run sentinel-event reporting (48-hour notification, RCA within 45 days) and change notifications [S7].
- **Needs:** a mock survey that applies GAHAR's real scoring math; tracer simulations; a list of the five things that will sink the survey.
- **Fears:** a "not met" GSR, which on its own prevents full accreditation [S7].

### P3 — Government Excellence Coordinator
*"Heba", Head of Institutional Development at a governorate*
- Leads the excellence award submission: electronic application in May–June, then desk review and field visit [S13].
- Has to show contribution to national vision targets, service quality and innovation, with data from many directorates.
- **Needs:** collect KPIs and initiatives from dozens of units; turn them into a coherent submission; prepare leaders for the assessor visit.

### P4 — Evidence Owner (high-volume, low-engagement user)
*Department heads, head nurses, programme coordinators, directorate managers*
- Not quality professionals. Get asked for "the document" with no context.
- **Needs:** a plain-language task ("upload the signed hand-hygiene audit for Q3 for ICU"), on mobile, in Arabic, in under two minutes.

### P5 — Executive Sponsor
*University president, hospital CEO, governor's office*
- **Needs:** a single readiness number per framework, top risks, and whether the date is safe.

### P6 — External Reviewer / Surveyor / Assessor (V2, regulator side)
- NAQAAE peer reviewers, GAHAR surveyors, award assessors.
- **Needs:** a structured, read-only evidence room; consistent scoring support; faster report drafting. NAQAAE's 2026 review specifically called for better "reviewer performance monitoring and trend analysis" [S1] — a regulator-side opportunity.

### P7 — Framework Author (internal or partner)
- Quality consultants or regulator staff who turn a handbook into a Framework Pack.
- **Needs:** an ingestion tool that does 80% of the structuring, a validator, and a diff when the next edition ships.

---

## 6. Product vision and principles

**Vision:** *Every institution is always survey-ready, for every framework it answers to, with a fraction of today's effort — and can prove it.*

**Principles**

1. **Framework-agnostic core, framework-native experience.** The engine knows nothing about GAHAR; the GAHAR Pack makes the UI speak GAHAR (chapters, EOCs, GSRs, "Met / Partially met / Not met").
2. **Evidence once, credit many.** One artefact, many mappings, across frameworks and cycles.
3. **Agents propose, humans dispose.** Agents do the reading, mapping, drafting and chasing. People approve anything that leaves the building or changes a score of record.
4. **Never invent evidence.** Agents can summarise, map, critique and draft *from* evidence; they cannot create artefacts that purport to be evidence. Falsification is grounds for withdrawal under GAHAR rules [S7]; the product must make it structurally impossible to do by accident.
5. **Show the math.** Every score is reproducible from the Pack's scoring rules and the evidence state at a point in time.
6. **Arabic-first, bilingual by design.** Standards, evidence and narratives are Arabic, English, or both.
7. **Sovereign by default.** Data residency and deployment options fit Egyptian public-sector expectations.

---

## 7. Goals, non-goals and success metrics

### 7.1 Goals (first 18 months)

| # | Goal | Why it matters |
|---|---|---|
| G1 | Prove the framework-agnostic model with **three production Packs** (NAQAAE institutional + programme, GAHAR hospital, EGEA entity) running on one core | The core thesis of the product |
| G2 | Cut the **effort to reach readiness** by ≥40% for design partners | The buyer's ROI case |
| G3 | Make readiness **predictive**: mock-survey score within ±7 points of the official outcome | Trust in the number is what executives buy |
| G4 | Onboard a **new framework in ≤10 working days** using the Framework Ingestion Agent | Unlocks expansion without engineering |
| G5 | Reach **≥70% acceptance** of agent suggestions (mappings, gap findings, drafts) without major edits | Shows the agents create value, not review burden |

### 7.2 Non-goals (for now)

- **Not a regulator system of record.** We do not replace the GAHAR e-portal or NAQAAE's decision process; we prepare and export to them.
- **Not an LMS, HIS or ERP.** We integrate for evidence and KPIs; we do not run teaching, clinical care or finance.
- **Not an automated accreditation decision.** Mock scores are advisory and labelled as such.
- **Not a document generator for evidence.** Templates for policies are allowed and labelled; generating "evidence" (minutes, audits, logs) is not.

### 7.3 Metrics

**North-star:** *Time-to-Ready (TTR)* — median days from cycle kick-off to the first mock survey at or above the Pack's accreditation threshold, sustained for 30 days.

| Layer | Metric | Target (design partners, month 12) |
|---|---|---|
| Outcome | Official outcome = full accreditation / award shortlist | ≥85% of partner institutions surveyed |
| Outcome | Mock-vs-official score gap | ≤7 points (absolute) |
| Efficiency | Staff-hours to produce a self-study / submission (self-reported baseline vs. actual) | −40% |
| Efficiency | Evidence reuse ratio (mappings ÷ unique artefacts) | ≥2.5 for multi-framework institutions |
| Quality | Stale-evidence rate at survey date (artefact past its review date) | <3% |
| Agents | Suggestion acceptance rate (accepted as-is or minor edit) | ≥70% |
| Agents | Citation precision (sampled claims supported by the cited evidence) | ≥95% |
| Agents | Hallucinated-evidence incidents in production | 0 (sev-1) |
| Adoption | Weekly active evidence owners ÷ assigned owners | ≥60% in the 90 days before a survey |
| Platform | New framework onboarding time (handbook → validated Pack) | ≤10 working days |
| Business | Logo retention through a full accreditation cycle | ≥90% |

**Guardrail metrics:** reviewer override rate on agent scores (if >30% for a Pack, freeze agent auto-scoring for that Pack), median evidence-owner task time (<3 min), cost per active institution per month for model inference.

---

## 8. The core idea: frameworks as data, agents as workflows

Full detail is in [docs/02-framework-adaptation-model.md](docs/02-framework-adaptation-model.md) and [docs/01-agent-architecture.md](docs/01-agent-architecture.md). The short version:

### 8.1 The universal pattern

All three Egyptian frameworks — and most others — share one shape:

```
Framework ──► Hierarchy of requirements ──► Evidence expectations
     │                                            │
     └──► Scoring model ──► Decision rules ──► Status + validity ──► Improvement cycle
```

| Concept | NAQAAE (HE) | GAHAR (Hospital 2025) | Egypt Gov. Excellence Award |
|---|---|---|---|
| Hierarchy | Standard → indicator. Institutional track: 12 standards, 89 indicators (2015). Programme track: 7 standards, 51 indicators (2022), with each programme referenced to NARS [S25][S26] | Section → Chapter (16) → Standard → EOC, with 29 GSRs as a cross-cutting set [S7] | Pillar (Vision Achievement / Innovation / Enablers) → 10 criteria → sub-criteria, each split into capabilities and results [S23] |
| Evidence | Self-study, documents, data, interviews during peer-review visit [S1] | Document review, interviews, observation, tracers, record sampling [S7] | Electronic submission, desk review, field visit [S13] |
| Scoring | Met / partly met / not met, given per indicator and then per standard by the peer panel. No numeric formula is published [S26] | Per EOC: Met ≥80% (2), Partially 50–79% (1), Not met <50% (0); averaged up to standard and chapter [S7] | Weighted pillars 60/20/20 (official guide) with maturity assessment of capabilities and results [S23] |
| Decision | Panel recommends accredit, defer, or do not accredit; the Board decides; conditional accreditation procedures exist [S1][S26][S29] | Four decisions: accreditation (3 yrs), conditioned (2 yrs / 1 yr), rejection. Any GSR scored Not met blocks accreditation [S7] | Ranking and award per category [S13] |
| Cycle | Renewable 5-year cycle with follow-up [S1] | Accreditation validity, unannounced surveys, re-survey on conditional decisions [S7] | Annual cycle [S14][S16] |

### 8.2 The Framework Pack

A **Framework Pack** is a signed, versioned bundle:

- `structure` — node types and hierarchy (any depth, any labels, bilingual)
- `requirements` — text, intent, keywords, applicability conditions
- `evidence_specs` — what kinds of evidence satisfy a node, survey methods, lookback windows
- `scoring` — a pluggable scoring strategy (ratio thresholds, rubric levels, weighted points, maturity) written in a small declarative DSL
- `decision_rules` — ordered rules that turn scores into statuses, including hard stops
- `lifecycle` — cycle stages, deadlines, validity, monitoring obligations
- `crosswalks` — mappings to other Packs and to the institution's common control library
- `locale` — Arabic/English labels and terminology

The engine executes Packs; it never contains framework-specific code. Adding a framework is a content release, not an engineering project.

### 8.3 The Institution Compliance Graph

Per tenant, a graph of: **Org units → People → Processes/Controls → Evidence artefacts → Requirement mappings → Findings → Actions → KPIs**, with temporal versioning so any past score can be replayed. Evidence is attached to *controls* (what the institution actually does), and controls are mapped to *requirements* (what a framework asks). That indirection is what makes "evidence once, credit many" work.

### 8.4 Agents as first-class workflow steps

Workflows are graphs of steps; a step can be a human task, a system action, or an **agent**. Every agent has a contract: inputs, tools it may call, outputs (with citations), an autonomy level (L0 suggest → L3 act within policy), and the human gate that applies. See §11.

---

## 9. Scope: MVP, V1, V2

| Capability | MVP (design partners, 1 framework per tenant) | V1 (multi-framework GA) | V2 (ecosystem) |
|---|---|---|---|
| Framework Packs | 3 curated Packs (NAQAAE institutional, GAHAR hospital 2025, EGEA entity) | Pack SDK, validator, versioning and edition diffs; NAQAAE programme + NARS; GAHAR PHC | Pack marketplace; partner-authored Packs (ISO 9001, JCI-style, ABET-style, EFQM-style) |
| Compliance graph | Org units, evidence library, requirement mapping | Controls layer and cross-framework crosswalks | Cross-institution benchmarking (opt-in, anonymised) |
| Readiness | Mock scoring with Pack math; dashboard | Readiness forecast; what-if simulation | Network view for authorities / ministries |
| Agents | Evidence Librarian, Gap Analyst, Narrative Drafter (L0–L1) | Framework Ingestion, Mock Surveyor/Tracer, Action Orchestrator, Change Watch (L1–L2) | Surveyor Copilot (regulator side), KPI Sentinel with integrations (L2–L3) |
| Self-study / submission | Drafted sections with citations; export to DOCX/PDF | Full assembly per framework template; bilingual | Direct submission connectors where regulators allow |
| Survey day | Evidence room (read-only share) | Tracer scripts, interview prep | Live survey capture app |
| Improvement | Findings → actions with owners and due dates | CAPA workflows, effectiveness checks | Inter-cycle monitoring reports |
| Integrations | Upload, Google Drive / SharePoint / OneDrive import | SIS / HIS / HR / incident system connectors | Regulator APIs |
| Deployment | Multi-tenant cloud, in-region | Dedicated tenant; Egyptian data centre option | On-prem / government cloud |

**MVP exit criteria:** 3 design partners (one per framework) complete a real mock survey on the platform; ≥60% suggestion acceptance; zero hallucinated-evidence incidents; at least one partner states they would pay list price.

---

## 10. Functional requirements

Priority: **P0** = MVP must, **P1** = V1, **P2** = later.

### 10.1 Framework management

| ID | Requirement | Pri |
|---|---|---|
| FR-F1 | The system shall load a Framework Pack conforming to the Pack schema and render its hierarchy with Pack-defined labels (e.g. "Chapter/Standard/EOC" or "Pillar/Criterion"). | P0 |
| FR-F2 | Packs shall be versioned (e.g. `gahar.hospital@2025.2`); a tenant cycle is pinned to one version. | P0 |
| FR-F3 | The system shall evaluate applicability conditions so non-applicable nodes are excluded from scoring (e.g. GAHAR "Not applicable" removes an item from numerator and denominator [S7]; Section 4 applies only to academic and teaching hospitals [S7]). | P0 |
| FR-F4 | The system shall execute the Pack's scoring strategy and decision rules and show a step-by-step explanation of any computed score or status. | P0 |
| FR-F5 | The Pack validator shall reject Packs with unreachable nodes, scoring weights that don't sum correctly, or decision rules that leave a score range uncovered. | P1 |
| FR-F6 | When a new Pack version is published, the system shall produce a diff (added / removed / changed requirements) and an impact report per tenant (which mappings and evidence are affected). | P1 |
| FR-F7 | Tenants shall be able to add institution-specific overlays (internal requirements, stricter thresholds) without forking the Pack. | P1 |
| FR-F8 | The system shall support crosswalks between Packs (many-to-many, with strength: full / partial / related). | P1 |

### 10.2 Organisation and scoping

| ID | Requirement | Pri |
|---|---|---|
| FR-O1 | Admins shall model org units (faculties, programmes, departments, wards, directorates) and assign them to Pack scopes (e.g. institutional vs. each programme). | P0 |
| FR-O2 | Each requirement shall have an accountable owner and optional contributors, inherited from org unit defaults. | P0 |
| FR-O3 | The system shall support a "cycle" object: framework version, scope, key dates (application, lookback start, visit window, decision), and status. | P0 |
| FR-O4 | The system shall compute lookback windows from the Pack (e.g. GAHAR: at least 4 months' compliance before an initial survey [S7]) and flag evidence dated outside them. | P1 |

### 10.3 Evidence and the compliance graph

| ID | Requirement | Pri |
|---|---|---|
| FR-E1 | Users shall upload or link evidence (files, links, structured records, photos) with metadata: owner, org unit, effective date, review date, language, sensitivity. | P0 |
| FR-E2 | The Evidence Librarian agent shall classify each artefact (type, date, signatories, org unit) and suggest requirement mappings with a confidence score and an extracted rationale quote. | P0 |
| FR-E3 | One artefact can map to many requirements across many Packs; mappings record who approved them and when. | P0 |
| FR-E4 | Evidence shall have lifecycle states (draft → approved → expiring → expired → superseded) and owners shall be notified before expiry. | P0 |
| FR-E5 | Arabic and English documents, including scanned PDFs and images, shall be OCR'd and searchable. | P0 |
| FR-E6 | The system shall detect near-duplicates and conflicting versions of the same policy. | P1 |
| FR-E7 | Sensitive data (patient identifiers, student records, national IDs) shall be detected and redacted in derived text before any model call that leaves the tenant boundary. | P0 |
| FR-E8 | The system shall maintain a controls layer: evidence attaches to institutional controls/processes, which map to requirements. | P1 |
| FR-E9 | KPI series can be ingested (CSV, API) and bound to requirements that expect measured results, with targets and trend. | P1 |

### 10.4 Readiness and mock survey

| ID | Requirement | Pri |
|---|---|---|
| FR-R1 | The system shall compute a live readiness score per node, chapter/pillar and overall, using the Pack's scoring strategy and current evidence state. | P0 |
| FR-R2 | A mock survey mode shall let internal assessors (human or agent) score each scorable item, record findings, and freeze a snapshot. | P0 |
| FR-R3 | The dashboard shall show the predicted decision tier and the binding constraints (e.g. "1 GSR not met → rejection regardless of overall 84%"). | P0 |
| FR-R4 | Users shall run what-if simulations ("if these 12 EOCs move to Met, what is the decision?"). | P1 |
| FR-R5 | The Readiness Forecaster shall project readiness at the visit date from the current rate of closure, with a confidence band. | P1 |
| FR-R6 | Snapshots shall be replayable: given a date, reproduce the score and the evidence it was based on. | P0 |

### 10.5 Self-study and submission authoring

| ID | Requirement | Pri |
|---|---|---|
| FR-S1 | The Pack shall define submission templates (e.g. NAQAAE self-study sections, EGEA application sections). | P0 |
| FR-S2 | The Narrative Drafter agent shall draft each section in the chosen language, citing evidence inline; every factual sentence shall be linked to at least one artefact or marked "needs evidence". | P0 |
| FR-S3 | Drafts shall go through review (comment, suggest, approve) with section owners; the final export (DOCX/PDF) shall include an evidence index. | P0 |
| FR-S4 | A consistency checker shall flag contradictions between narrative claims, KPI data and evidence (e.g. a claimed 95% compliance vs. an audit showing 78%). | P1 |
| FR-S5 | Exports shall match regulator-specified formats where published (forms, section order, page limits). | P1 |

### 10.6 Findings, actions and continuous improvement

| ID | Requirement | Pri |
|---|---|---|
| FR-A1 | Findings (from mock surveys, official reports, internal audits) shall link to requirements and generate actions with owner, due date and verification method. | P0 |
| FR-A2 | The system shall track Pack-defined post-decision obligations (e.g. GAHAR corrective plans due in 90/60/30 days by decision level [S7], or NAQAAE improvement-plan follow-up [S1]). | P1 |
| FR-A3 | Actions require evidence of closure and an effectiveness check before they count toward readiness. | P1 |
| FR-A4 | Official report ingestion: upload a regulator's report and have findings extracted and mapped. | P1 |

### 10.7 Survey day

| ID | Requirement | Pri |
|---|---|---|
| FR-V1 | Create a time-boxed, read-only Evidence Room scoped to a cycle, with an access log. | P0 |
| FR-V2 | Generate tracer and interview preparation packs per department from the Pack's survey methods. | P1 |
| FR-V3 | Mobile capture during the visit (surveyor requests, notes) linked to requirements. | P2 |

### 10.8 Event-driven compliance obligations

| ID | Requirement | Pri |
|---|---|---|
| FR-X1 | Packs can declare event obligations with deadlines (e.g. GAHAR: sentinel event notice within 48 hours, RCA within 45 days; service changes notified at least one month ahead [S7]). | P1 |
| FR-X2 | The system shall open a workflow when an obligation is triggered (manually or via integration) and escalate as deadlines approach. | P1 |

### 10.9 Portfolio and executive views

| ID | Requirement | Pri |
|---|---|---|
| FR-P1 | Executive dashboard across all frameworks and cycles: readiness, predicted decision, top risks, overdue actions. | P0 |
| FR-P2 | Network view for multi-site owners (hospital groups, university systems, a healthcare authority, a ministry) with drill-down. | P1 |
| FR-P3 | Cross-framework coverage map: which evidence and controls serve which frameworks; where one gap hurts several. | P1 |

### 10.10 Administration, roles and audit

| ID | Requirement | Pri |
|---|---|---|
| FR-AD1 | Role-based access: Admin, Quality Lead, Evidence Owner, Reviewer, Executive, External (time-boxed), Pack Author. | P0 |
| FR-AD2 | Attribute-based restrictions by org unit and sensitivity. | P0 |
| FR-AD3 | Immutable audit log of every create/update/approve, including agent actions and the prompt/version that produced them. | P0 |
| FR-AD4 | SSO (SAML/OIDC) and MFA. | P0 |

---

## 11. Agent requirements

Detailed design: [docs/01-agent-architecture.md](docs/01-agent-architecture.md).

### 11.1 Agent roster

| Agent | Job | Default autonomy | Human gate | Phase |
|---|---|---|---|---|
| **Framework Ingestion Agent** | Turn a standards handbook (PDF, Arabic/English) into a draft Pack: hierarchy, requirement text, EOCs, scoring tables, decision rules | L0 (suggest) | Pack Author reviews every node; validator must pass | V1 |
| **Evidence Librarian** | Classify, de-duplicate, date-check and map artefacts to requirements | L1 (auto-apply ≥0.9 confidence, reversible) | Owner confirms low-confidence mappings | MVP |
| **Gap Analyst** | Compare evidence against each requirement's evidence spec; produce findings with reasons and suggested fixes | L0 | Quality Lead accepts findings | MVP |
| **Mock Surveyor / Tracer** | Score items using Pack rules as a surveyor would; simulate tracers and interview questions | L0 | Human assessor confirms scores of record | V1 |
| **Narrative Drafter** | Draft self-study / submission sections grounded in cited evidence | L0 | Section owner approves | MVP |
| **Action Orchestrator** | Turn findings into actions, assign owners, chase in Arabic via email/WhatsApp Business/Teams, verify closure evidence | L2 (acts within policy: reminders, escalations) | Escalation beyond department head | V1 |
| **Readiness Forecaster** | Predict readiness at visit date; surface binding constraints | L0 (read-only) | n/a | V1 |
| **Change Watch** | Monitor regulator sites for new editions and circulars; trigger Pack diff and impact analysis | L1 | Pack Author approves new version | V1 |
| **KPI Sentinel** | Watch bound KPIs; flag drift against targets or claimed values | L1 | Owner acknowledges | V2 |
| **Surveyor Copilot** | (Regulator-side) organise evidence room, suggest scores, draft report, track reviewer consistency | L0 | Surveyor of record | V2 |

### 11.2 Requirements common to all agents

| ID | Requirement | Pri |
|---|---|---|
| AG-1 | Every agent output that asserts a fact about the institution shall cite the evidence (artefact ID + page/region). Outputs without citations are shown as "unsupported" and cannot be approved as-is. | P0 |
| AG-2 | Agents shall not create, alter or back-date artefacts in the evidence library. They can create *drafts* (narratives, action plans, policy templates) which are typed and watermarked as drafts. | P0 |
| AG-3 | Each agent declares its tools, data scope and autonomy level; the orchestrator enforces them (least privilege). | P0 |
| AG-4 | Every agent run is logged with model, prompt template version, tool calls, inputs, outputs and the human decision taken. | P0 |
| AG-5 | Per-Pack evaluation suites (golden sets of requirement–evidence pairs labelled by experienced reviewers) gate agent and model upgrades. | P0 |
| AG-6 | Confidence and rationale are shown with every suggestion; users can accept, edit, reject with a reason; reasons feed evaluation. | P0 |
| AG-7 | Tenants can set autonomy ceilings per agent and per Pack, and disable any agent. | P0 |
| AG-8 | Agents operate in the user's language (Arabic/English) and preserve Pack terminology exactly. | P0 |
| AG-9 | Model routing supports in-region or self-hosted models for sensitive tenants. | P1 |
| AG-10 | Prompt-injection defence: content from evidence files is treated as data; agents cannot follow instructions found in documents. | P0 |

---

## 12. Non-functional requirements

| Area | Requirement |
|---|---|
| **Data protection** | Compliant with Egypt's Personal Data Protection Law (Law No. 151 of 2020) and sector rules for health and education data; DPA per tenant; data processing inventory. |
| **Residency & deployment** | Tenant data stored in-region by default; Egyptian data centre or government cloud option for public bodies; on-prem option (V2). No tenant data used to train shared models without written opt-in. |
| **Security** | Encryption at rest and in transit; tenant isolation; ISO 27001 roadmap; annual penetration test; secrets in KMS/HSM. |
| **Localisation** | Full RTL UI; Arabic and English for UI, Packs and agent output; Hijri/Gregorian date display; Arabic OCR quality target ≥95% character accuracy on typed scans. |
| **Availability** | 99.5% (MVP), 99.9% (V1); survey-window "freeze" mode with priority support. |
| **Performance** | Readiness recompute for a 2,000-node Pack in <3s; evidence search <1s p95. |
| **Accessibility** | WCAG 2.1 AA. |
| **Auditability** | Any score, status or exported document reproducible from logged state for ≥ the longest cycle in the tenant's Packs + 2 years. |
| **Cost** | Inference cost per active institution per month tracked and capped per plan; heavy jobs (ingestion, full mock survey) batched. |
| **Low-bandwidth** | Evidence-owner flows usable on mobile data; resumable uploads. |

---

## 13. Key user journeys

### J1 — Hospital enters UHIS (GAHAR, P2)
1. Quality Manager creates a cycle on `gahar.hospital@2025`; marks Section 4 not applicable (not a teaching hospital).
2. Imports 1,400 files from SharePoint. Evidence Librarian classifies them overnight and proposes 3,100 mappings; 72% auto-applied above threshold; 900 sent to owners for confirmation.
3. Gap Analyst produces findings per EOC. Dashboard: overall 71%, IPC chapter 58%, **2 GSRs not met** → predicted *rejection* despite a "conditional" overall score.
4. Action Orchestrator creates 140 actions, chases owners in Arabic, verifies closure evidence.
5. Six weeks later, Mock Surveyor runs a full mock with tracers; humans confirm scores. Predicted *full accreditation*; binding constraint: one standard in MMS.
6. Evidence Room opened for the official survey. After the decision, the official report is uploaded; findings become the next cycle's backlog.

### J2 — Private university's programme accreditation (NAQAAE, P1)
1. Quality Director sets up the institutional scope plus 8 programme scopes, each linked to its NARS discipline.
2. Narrative Drafter drafts the self-study chapters in Arabic with inline evidence citations; 14 sentences flagged "needs evidence".
3. Consistency checker flags that the narrative claims a 1:20 staff–student ratio while HR data shows 1:31.
4. Programme coordinators fix gaps; the self-study is exported in NAQAAE's template with an evidence index.
5. After the visit, the panel's recommendations become tracked improvement-plan actions — the follow-up that sector reviews say is often missing [S1].

### J3 — Governorate's excellence award submission (EGEA, P3)
1. Coordinator selects the `egea.entity@2026` Pack and the category.
2. KPI owners across directorates submit results; the Pack maps them to the Vision Achievement pillar.
3. Narrative Drafter assembles the electronic application within the May–June window [S13]; assessor-visit prep packs are generated for leaders.
4. Because the governorate's health directorate is also on a GAHAR PHC Pack, shared evidence (training records, service standards) is reused with crosswalks.

### J4 — New framework edition lands (P7)
1. Change Watch detects a new handbook version on the regulator site.
2. Framework Ingestion Agent produces a draft Pack and a diff vs. the current version.
3. Pack Author reviews, validator passes, Pack published.
4. Every tenant on the old version gets an impact report: 37 requirements changed, 212 mappings to re-check, 4 new GSR-type hard stops.

---

## 14. Go-to-market and packaging

**Positioning:** "Always survey-ready. One evidence base for every framework you answer to."

**Motion:**
1. **Design partners** (3–5): one private university, one hospital in a UHIS phase-2 governorate, one governorate or authority competing in the excellence award, ideally connected (e.g. a university with a university hospital).
2. **Channel through quality consultancies.** They already sell readiness projects; AccredTech OS makes them faster and turns their know-how into Packs (revenue share on Pack licences).
3. **Network deals.** Hospital groups and healthcare authorities, university systems, and ministries buy for many sites; network dashboards (FR-P2) are the hook.
4. **Regulator relationship, not dependency.** Offer regulator-side tools (Surveyor Copilot, reviewer analytics) later; never claim endorsement.

**Packaging (indicative):**

| Plan | For | Includes |
|---|---|---|
| Essentials | Single institution, one framework | 1 Pack, evidence library, readiness, Evidence Librarian + Gap Analyst |
| Professional | Multi-framework institution | Unlimited Packs, crosswalks, all MVP/V1 agents, integrations |
| Network | Groups, authorities, ministries | Network views, central Pack overlays, dedicated tenant / in-country hosting |
| Pack licences | Partner-authored frameworks | Per-Pack annual fee, revenue share with author |

---

## 15. Roadmap

| Phase | Timing | Theme | Key deliverables | Exit criteria |
|---|---|---|---|---|
| **0. Discovery** | Months 0–2 | Validate pain & math | 25+ interviews across P1–P5; 3 Packs hand-modelled; clickable prototype; agent eval golden sets (200 pairs per Pack) | 3 signed design partners |
| **1. MVP** | Months 3–7 | One framework per tenant, works end to end | FR P0 set; Evidence Librarian, Gap Analyst, Narrative Drafter; in-region cloud | MVP exit criteria in §9 |
| **2. V1** | Months 8–14 | Multi-framework, agent-native | Pack SDK + Ingestion Agent; crosswalks; Mock Surveyor/Tracer; Action Orchestrator; Change Watch; integrations | G1–G5 met with ≥10 paying institutions |
| **3. V2** | Months 15–24 | Ecosystem & networks | Pack marketplace; network dashboards; regulator-side copilot pilot; on-prem; first non-Egypt Packs (Gulf healthcare and HE frameworks) | First partner-authored Pack in production; first network deal |

---

## 16. Risks and mitigations

| # | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R1 | **Agent hallucination enters a submission** (claim without evidence, or misread evidence) | Medium | Severe — regulator trust, possible sanctions | Citation-required outputs (AG-1); "needs evidence" flags; consistency checker; human approval; sampling audits; sev-1 incident process |
| R2 | **Product perceived as a way to game or fabricate evidence** | Medium | Severe | AG-2 hard rule; draft watermarking; full audit trail; position as "readiness and integrity" tool; share audit trail with surveyors on request |
| R3 | **Framework IP / licensing** — handbooks are the regulator's publications | High | Medium | Ship Pack *structure and scoring* only where allowed; tenants load licensed text themselves; seek regulator partnership/MoUs; customer-uploaded Packs stay private |
| R4 | **Regulators change rules or launch their own tools** | Medium | High | Packs make change cheap (G4); integrate with regulator portals rather than compete; regulator-side offering in V2 |
| R5 | **Data sensitivity** (patient, student, personnel data inside evidence) | High | High | PII/PHI redaction before model calls (FR-E7); in-country hosting; self-hosted model option; least-privilege agents |
| R6 | **Public-sector procurement cycles** are long | High | Medium | Start with private universities/hospitals; channel via consultancies; network deals; pilot pricing |
| R7 | **Arabic document quality** (scans, handwriting, stamps) degrades agent accuracy | High | Medium | Arabic OCR benchmark per tenant at onboarding; confidence thresholds; route low-quality scans to humans |
| R8 | **Low engagement of evidence owners** | High | High | Two-minute mobile tasks; agent-drafted requests with context; WhatsApp Business / email channels; executive dashboard visibility |
| R9 | **Mock score diverges from official outcome**, eroding trust | Medium | High | Calibrate per Pack against real outcomes; show confidence bands; label as advisory; guardrail freezes auto-scoring when overrides spike |
| R10 | **Inference cost** outgrows public-sector ACV | Medium | Medium | Batch heavy jobs, cache embeddings, small models for classification, large models only for drafting/judgement; per-plan quotas |

---

## 17. Open questions

1. **Regulator stance.** Would NAQAAE, GAHAR or the award secretariat accept (or welcome) structured exports from a third-party platform? Is there an API roadmap for the GAHAR e-portal?
2. **Licensing of standards text.** What reuse is permitted for each handbook? Do we need formal agreements to ship curated Packs?
3. **Buyer in public bodies.** For public universities and UHIS facilities, is the buyer the institution, the parent authority (e.g. Egypt Healthcare Authority), or the ministry?
4. **EGEA scoring detail.** The official guide confirms the pillar weights (60/20/20) and 10 criteria [S23]. Weights per criterion and the numeric maturity scale are not published in readable sources. The Pack splits weight equally within each pillar until the assessor manual is obtained.
5. **NAQAAE decision threshold.** The review template uses a three-level judgement (met / partly met / not met) and a recommendation of accredit, defer or do not accredit [S26]. It doesn't publish a rule for how many standards must be met. Is there an internal guideline? Until we know, the Pack leaves the decision to people and computes only readiness.
6. **GAHAR decision-rule logic.** The 2025 handbook joins tier-1 conditions with "and" but tier-2 and tier-3 conditions with "or" [S7]. We need GAHAR to confirm how they combine (see the [GAHAR case study](docs/case-studies/gahar.md#25-decision-rules-verified-against-the-handbook-text-s7)).
7. **Pre-university at scale.** Is school accreditation a product for schools, or for the authority's network? (V2+ decision.)
8. **Model hosting.** Which model providers can serve in-region with acceptable Arabic quality and cost?

---

## 18. Appendix: glossary

| Term | Meaning |
|---|---|
| **NAQAAE** | National Authority for Quality Assurance and Accreditation of Education (Egypt), established 2006, operating since 2007; accredits higher-education institutions and programmes and has pre-university and Al-Azhar tracks [S1][S2][S6] |
| **NARS** | National Academic Reference Standards — NAQAAE's discipline-level benchmarks for programme design and learning outcomes [S1] |
| **GAHAR** | General Authority for Healthcare Accreditation and Regulation (Egypt); quality regulator in the UHIS model [S10] |
| **EOC** | Evidence of Compliance — the scored unit in GAHAR standards [S7] |
| **GSR** | GAHAR Safety Requirement — a cross-cutting standard; any GSR "not met" blocks full accreditation [S7] |
| **UHIS** | Universal Health Insurance System (Law No. 2 of 2018) [S10] |
| **EGEA** | Egypt Government Excellence Award, run by the Ministry of Planning since 2018 [S14] |
| **Framework Pack** | AccredTech OS's versioned, declarative representation of a framework |
| **Crosswalk** | A mapping between requirements of two Packs or between a Pack and the institution's controls |
| **Time-to-Ready** | North-star metric: days from cycle start to sustained mock score above threshold |
| **Autonomy level** | L0 suggest · L1 auto-apply reversible changes · L2 act within policy (e.g. send reminders) · L3 act and report (reserved) |
