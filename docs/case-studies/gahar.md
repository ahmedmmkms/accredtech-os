# Case study: GAHAR (Egyptian healthcare accreditation) as a Framework Pack

*Part of the [AccredTech OS PRD](../../PRD.md). Sources are cited as `[S#]`; see [research-sources.md](../research-sources.md). Status: draft v1.0, 27 Nov 2026.*

**Why GAHAR is a good test of the platform:** it has the deepest hierarchy, the most quantitative scoring, cross-cutting "hard stop" requirements, multiple facility programmes with different rules (hospital vs. primary health care), and event-driven obligations between surveys. If the Pack model can express GAHAR, it can express most healthcare frameworks.

---

## 1. Framework at a glance

| Item | What the sources say |
|---|---|
| Regulator | General Authority for Healthcare Accreditation and Regulation (GAHAR) — the quality regulator in the Universal Health Insurance System (Law No. 2 of 2018), which separates financing (UHIA), provision (Egypt Healthcare Authority) and quality regulation (GAHAR) [S10] |
| International standing | PHC standards were submitted for ISQua accreditation in December 2024 [S8]; a secondary source states GAHAR itself is ISQua-accredited [S9] *(verify against ISQua before external use)* |
| Hospital standards | 2025 handbook (second edition), 4 sections, 16 chapters, 29 GAHAR Safety Requirements (GSRs) [S7] |
| Scope | MoHP, military, police, sectorial, private, charity, academic and teaching hospitals; excludes day-care, long-term care, mobile hospitals, alternative medicine, wellness centres and virtual hospitals [S7] |
| PHC standards | 2025 provisional accreditation standards: basic requirements, prerequisites, GSRs, Essential Quality Requirements (EQRs), Operating Manual [S8] |
| Scale signals | GAHAR surveyed 368 facilities for UHIS phase-2 readiness; ran 799 technical-support programmes in FY2025/26; 131 of 157 Canal Region UHIS facilities are accredited [S10] |

---

## 2. Mapping the hospital handbook to the Pack

### 2.1 Structure

| Pack level | GAHAR concept | Example |
|---|---|---|
| `section` | Section 1–4 | Section 2: Patient-Centered Standards |
| `chapter` | 16 chapters with 3-letter codes | IPC — Infection Prevention and Control |
| `standard` | Coded standard with statement, keywords, intent (normative "why", informative "how"), survey guide [S7] | `IPC.05` |
| `eoc` (scorable) | Evidence of Compliance items scored on survey [S7] | `IPC.05.3` |
| tag `gsr` | Cross-cutting GAHAR Safety Requirements (29 in the hospital handbook) [S7] | Patient identification |

Chapters (verified from the handbook's table of contents and acronym list [S7]):

| Section | Chapters |
|---|---|
| 1. Accreditation Prerequisites & Conditions | APC (3 standards, APC.01–03) |
| 2. Patient-Centered | PCC Patient-Centeredness Culture (16 standards), ACT Access, Continuity & Transition of Care, ICD Integrated Care Delivery, CSS Critical & Special Care Services, DAS Diagnostic & Ancillary Services, SAS Surgery, Anesthesia & Sedation, MMS Medication Management & Safety |
| 3. Organization-Centered | EFS Environmental & Facility Safety, IPC Infection Prevention & Control, OGM Organization Governance & Management, CAI Community Assessment & Involvement, WFM Workforce Management, IMT Information Management & Technology, QPI Quality & Performance Improvement |
| 4. Academic & Teaching Hospitals | ATH, applies only when the hospital is academic/teaching |

The 29 GSRs are listed in the handbook as a cross-cutting set with no standards scored under the GSR chapter itself; each GSR is scored where it lives in its home chapter [S7]:

| Group | GSRs |
|---|---|
| General patient safety (11) | GSR.01 Patient identification · 02 Verbal and telephone orders · 03 Critical results · 04 Handover communication · 05 Fall assessment and prevention · 06 Pressure ulcer prevention · 07 VTE prophylaxis · 08 Critical alarms · 09 Catheter and tube misconnections · 10 Recognition and response to clinical deterioration · 11 Cardiopulmonary resuscitation |
| Diagnostic & ancillary (2) | GSR.12 Radiation safety programme · 13 Laboratory safety programme |
| Surgical & invasive (4) | GSR.14 Surgical site marking · 15 Pre-operative checklist · 16 Time-out / sign-out · 17 Instrument retention prevention |
| Medication (4) | GSR.18 Medication reconciliation (BPMH) · 19 Medication storage and labelling · 20 High-alert medications and concentrated electrolytes · 21 Look-alike / sound-alike medications |
| Infection prevention (1) | GSR.22 Hand hygiene |
| Environment & facility (6) | GSR.23 Fire and smoke safety · 24 Fire drills · 25 Hazardous materials safety · 26 Safety management plan · 27 Medical equipment plan · 28 Utilities management plan |
| Information management (1) | GSR.29 Abbreviations |

*Not yet verified:* standard counts for the 13 chapters after PCC, and the handbook's total standard count. The public PDF text could only be read up to page 57.

### 2.2 Applicability

```yaml
applicability:
  section_4: "facility.is_academic_or_teaching == true"
  CSS: "facility.services intersects ['icu','nicu','burn','dialysis', ...]"   # illustrative
  not_applicable_handling: exclude_from_numerator_and_denominator             # per [S7]
```

### 2.3 Evidence specs and survey methods

Survey methods named in the handbook and PHC standards: document and policy review, staff interviews, medical record sampling, observation including tracers, and unannounced surveys [S7][S8]. Each maps to a reusable `evidence_spec`, which drives both the Gap Analyst (what to look for) and the Mock Surveyor (what to simulate, e.g. a patient tracer across ACT → ICD → MMS → IPC).

### 2.4 Scoring — directly from the handbook

```yaml
scoring:
  item:                                 # per EOC  [S7]
    strategy: ratio_threshold
    bands:
      - { min: 0.80, level: met,          points: 2 }
      - { min: 0.50, level: partially_met, points: 1 }
      - { min: 0.00, level: not_met,       points: 0 }
    not_applicable: exclude
  aggregate:
    standard: { fn: mean, of: eoc.points, normalise_to: percent }   # Met ≥80, Partial 50–79, Not met <50
    chapter:  { fn: mean, of: standard.percent }                     # average of applicable standards [S7]
    overall:  { fn: mean, of: chapter.percent }
```

### 2.5 Decision rules (verified against the handbook text [S7])

The 2025 hospital handbook defines four decisions. Quoted conditions, from the "Accreditation decision rules" section (handbook p.16–17):

| Decision | Status and validity | Conditions as written | After the decision |
|---|---|---|---|
| **1st** | Accreditation, 3 years | Overall compliance ≥80% **and** each chapter ≥70% **and** only one whole standard scored Not met **and** no single Not met GSR | Corrective action plan within 90 days |
| **2nd** | Conditioned accreditation, 2 years | Overall 70% to <80% **or** each chapter ≥60% **or** up to one standard Not met per chapter, **and** no single Not met GSR | CAP within 60 days; apply and pass the accreditation survey within 2 years |
| **3rd** | Conditioned accreditation, 1 year | Overall 60% to <70% **or** each chapter ≥50% **or** up to two standards Not met per chapter, **and** no single Not met GSR | CAP within 30 days; apply and pass the survey within 1 year |
| **4th** | Rejection | Overall <60% **or** one chapter <50% **or** more than two standards Not met per chapter **or** a Not met GSR | — |

Accreditation can also be suspended or withdrawn for failing follow-up surveys during conditioned accreditation, failing to submit corrective action plans, failing an unannounced survey, or not complying with GAHAR circulars [S7].

**A PM finding from encoding the rules.** Tier 1 joins its conditions with "and", while tiers 2 and 3 join them with "or". Read literally, a hospital at 55% overall whose chapters all score ≥60% would match the 2nd decision, while the 4th decision's "overall <60%" would also apply. The handbook doesn't say how to resolve this. The Pack therefore evaluates the rules in a fixed order, with the rejection hard stops checked first, and flags the ambiguity for confirmation with GAHAR. This is exactly the kind of issue that writing rules as executable, tested data brings to the surface. A spreadsheet would hide it.

```yaml
rules:                                   # evaluated top to bottom; first match wins
  - id: reject-gsr
    when: count_where(tag == 'gsr' and level == 'not_met') > 0
    outcome: rejected
    hard_stop: true
  - id: reject-floor                     # 4th decision, non-GSR conditions
    when: overall < 60 or min(chapter.percent) < 50
          or any(chapter, count_where(node == 'standard' and level == 'not_met') > 2)
    outcome: rejected
    hard_stop: true
  - id: decision-1
    when: overall >= 80 and min(chapter.percent) >= 70
          and count_where(node == 'standard' and level == 'not_met') <= 1
    outcome: accredited
    validity: P3Y
    post_decision: { corrective_plan_due: P90D }
  - id: decision-2
    when: overall >= 70 or min(chapter.percent) >= 60
          or for_all(chapter, count_where(node == 'standard' and level == 'not_met') <= 1)
    outcome: conditioned_accreditation
    validity: P2Y
    post_decision: { corrective_plan_due: P60D, resurvey_within: P2Y }
  - id: decision-3
    when: true                           # remaining cases: overall ≥60, chapters ≥50, ≤2 Not met per chapter
    outcome: conditioned_accreditation
    validity: P1Y
    post_decision: { corrective_plan_due: P30D, resurvey_within: P1Y }
review_flags:
  - "Source mixes 'and'/'or' across tiers; ordering above is an interpretation pending GAHAR confirmation."
```

```yaml
# tests/decisions.yaml (excerpt)
- { name: "84% overall but one GSR Not met", given: { overall: 84, chapter_min: 75, gsr_not_met: 1 }, expect: rejected }
- { name: "clean pass",                       given: { overall: 86, chapter_min: 72, standards_not_met: 1, gsr_not_met: 0 }, expect: accredited }
- { name: "weak chapter drags to tier 2",     given: { overall: 82, chapter_min: 65, gsr_not_met: 0 }, expect: conditioned_accreditation/P2Y }
- { name: "one chapter below 50%",            given: { overall: 78, chapter_min: 48, gsr_not_met: 0 }, expect: rejected }
```

### 2.6 Lifecycle and obligations (verbatim-level facts from [S7])

```yaml
lifecycle:
  eligibility: { operational_for_at_least: P6M }
  application: [register_on_eportal, upload_documents, sealed_declaration, pay_fees, survey_appointment]
  lookback: { initial: P4M, renewal: since_last_decision }
  decision_notice: { within_working_days: 30 }
  appeal_window: P15D
  suspension: { max: P6M, grounds: [failed_unannounced_survey, data_mismatch, unreported_sentinel_event, unreported_service_change] }
  withdrawal_grounds: [falsification, refusing_surveyors, legal_closure, relocation, suspension_exceeded]

obligations:
  - id: sentinel-event
    steps: [ { notify_regulator: PT48H }, { root_cause_analysis: P45D } ]
  - id: service-change
    trigger: "service added/cancelled or volume change > 20%"
    steps: [ { notify_regulator: { at_least_before: P1M } } ]
```

Note the product implication of the withdrawal grounds: **falsification** is a reason to lose accreditation. This is why the agent architecture forbids agents from creating or altering evidence (see [agent architecture §9](../01-agent-architecture.md#9-safety-rules-non-negotiable)).

---

## 3. A second programme in the same Pack family: PHC provisional accreditation

GAHAR's primary health care programme uses a different structure and different maths — a good demonstration that one regulator can need several Packs that share chapter vocabulary and crosswalks.

| Element | PHC provisional standards [S8] |
|---|---|
| Sections | (1) Basic requirements (licences: 5 for governmental PHCs, 8 for non-governmental); (2) Prerequisites (APC.01–02); (3) GSRs; (4) Essential Quality Requirements; (5) Operating Manual |
| Item scoring | Met ≥80% (2) / Partially met 50–79% (1) / Not met <50% (0) |
| Section weights | GSRs 45%, EQRs 45%, Operating Manual 10% |
| Decisions | Provisional accreditation for one year (overall and each section ≥80%, no GSR not met); conditional with second survey within 9 months (70–79% or ≤1 GSR not met); conditional within 6 months (60–69% or ≤2 GSRs not met); denial (<60%, >2 GSRs not met, basic requirements not met, or imminent life-threatening risk) |
| Validity | One calendar year, renewable; must apply for full accreditation within three years of the governorate joining UHIS |
| Other rules | ≥30% of medical professionals registered before the visit; lookback ≥1 month for initial applicants; decision within 15 working days |

```yaml
# gahar.phc-provisional@2025 — excerpt
scoring:
  aggregate:
    overall:
      fn: weighted_mean
      of: { gsr: 45, eqr: 45, operating_manual: 10 }
rules:
  - id: basic-requirements
    when: any(section == 'basic_requirements' and level != 'met')
    outcome: denied
    hard_stop: true
  - id: provisional
    when: overall >= 80 and min(section.percent) >= 80 and gsr_not_met == 0
    outcome: provisional_accreditation
    validity: P1Y
  - id: conditional-9m
    when: (overall >= 70 or min(section.percent) >= 70) and gsr_not_met <= 1
    outcome: conditional
    resurvey_within: P9M
    once_per_facility: true
  - id: conditional-6m
    when: (overall >= 60 or min(section.percent) >= 60) and gsr_not_met <= 2
    outcome: conditional
    resurvey_within: P6M
    once_per_facility: true
  - id: denial
    when: true
    outcome: denied
```

---

## 4. What the product does for a GAHAR customer

| Moment | Product behaviour |
|---|---|
| Entering UHIS | Network view for a healthcare authority: readiness of every facility in a governorate, predicted decision tier, binding constraints (e.g. "GSR not met at 9 of 26 hospitals") |
| Preparation | Evidence Librarian maps policies, audits and records to EOCs; Gap Analyst proposes EOC levels from sampled audit ratios using the 80/50 bands |
| Mock survey | Mock Surveyor generates tracers; deterministic engine applies the decision rules; dashboard shows "overall 84% but 1 GSR Not met → rejected" |
| Between surveys | Sentinel-event and service-change obligations run as workflows with 48-hour and 1-month deadlines; unannounced-survey readiness stays visible |
| After the decision | Corrective plan deadlines generated from the decision tier; official report findings extracted into actions |

---

## 5. Open items before publishing this Pack

1. Get per-chapter standard counts and the total standard count from the full 2025 handbook, and confirm with GAHAR how the "and/or" conditions across decision tiers combine.
2. Confirm licensing terms for including standard text in a commercial Pack.
3. Confirm current ISQua accreditation status from ISQua directly.
4. Confirm whether GAHAR accreditation is a formal precondition for UHIS contracting (sources reviewed describe readiness surveys "before joining", not a hard rule [S10]).
