# Case study: NAQAAE (Egyptian education accreditation) as a Framework Pack

*Part of the [AccredTech OS PRD](../../PRD.md). Sources are cited as `[S#]`; see [research-sources.md](../research-sources.md). Status: draft v1.0, 27 Nov 2026.*

**Why NAQAAE is a good test of the platform:** unlike GAHAR, NAQAAE accreditation leans on **peer-review judgement** and long **narrative self-studies** rather than ratio scoring. It also runs **parallel tracks** (institution and each programme) and attaches **discipline reference standards** (NARS) to programmes. If the Pack model can carry judgement-based scoring and reference sets cleanly, it generalises to most higher-education accreditors.

---

## 1. Framework at a glance

| Item | What the sources say |
|---|---|
| Body | National Authority for Quality Assurance and Accreditation of Education; established by law in 2006 (Law/Decree No. 82 of 2006 — the 2026 external review uses both names), operating since November 2007; autonomous public entity under the supervision of the Prime Minister [S1][S2] |
| Mandate | Develop accreditation standards; institutional and programme accreditation; monitor improvement plans; build quality culture; align with the National Qualifications Framework; international benchmarking [S1] |
| Strategy | Strategic Plan 2025–2030 with seven pillars including "digitalization and innovation" [S1] |
| Cycle | Renewable five-year accreditation cycle with follow-up and re-accreditation [S1] |
| Standards documents | Institutional accreditation standards for faculties and institutes (3rd ed., July 2015: 12 standards, 89 indicators) [S26]; programme accreditation standards (2nd ed., July 2022: 7 standards, 51 indicators) [S25][S27]. Rules for applying in 2026–2027, conditional-accreditation procedures and 2025 programme/course specification templates are on NAQAAE's publications page [S29] |
| Reference standards | NARS for many disciplines (medicine, basic sciences, engineering, pharmacy, nursing, law, commerce, and more) [S1][S6] |
| Other tracks | Pre-university self-assessment tools; Al-Azhar institutions [S6] |
| International standing | WFME recognition for medical-education accreditation, granted April 2019 for ten years (to April 2029) [S2]; found compliant with the African Standards and Guidelines for QA (ASG-QA) in a 2026 external review under HAQAA3 [S1] |
| Sector | 28 public universities, 10 technological universities, 68 private/national/international universities, 172 private higher institutes (2024/25) [S3]; ~3.8M HE students (2023/24) [S1] |

### What the 2026 external review tells a product manager

The HAQAA3 review (onsite visit March 2026; report June 2026) judged NAQAAE compliant overall, partially compliant on independence of evaluation and on its own periodic review, and listed areas to strengthen [S1]:

- Systematic follow-up of institutional improvement plans.
- Documentation of stakeholder engagement and use of feedback.
- Publication of complaints and appeals statistics.
- Integrated reviewer performance monitoring and trend analysis.
- Wider access to operational manuals and guidelines.

Each of these is a **product requirement in disguise**: the first two are institution-side features (FR-A1–A3, stakeholder feedback evidence), the last three are regulator-side opportunities (Surveyor Copilot, reviewer analytics, Pack publishing). This is the kind of evidence a PM uses to sequence a roadmap.

---

## 2. Mapping NAQAAE to the Pack

### 2.1 Scopes: one tenant, many tracks

```yaml
scopes:
  - id: institutional
    pack_part: institutional-standards@2015r
    applies_to: org_unit.type in ['faculty', 'institute']
  - id: programme
    pack_part: programme-standards@2022r
    applies_to: org_unit.type == 'programme'
    requires_reference_set: true          # each programme binds to a NARS discipline
```

A private university might run: 1 institutional scope per faculty + 1 programme scope per programme, all within one tenant, sharing one evidence library. This is the multi-scope pattern the platform needs anyway for hospital groups and ministries.

### 2.2 Structure (confirmed from the standards documents [S25][S26])

**Programme accreditation standards, 2nd edition (July 2022):** 7 standards, 51 indicators, no domains [S25][S27]. The 2009 first edition had 11 standards and 31 indicators grouped into two domains [S27]. Version diffs like this are what the Change Watch agent is built to handle.

| # | Standard (Arabic) | English | Indicators |
|---|---|---|---|
| 1 | رسالة وإدارة البرنامج | Programme mission and management | 8 |
| 2 | تصميم البرنامج | Programme design: adopts NARS or another approved reference standard; programme and course specifications; alignment matrices | 8 |
| 3 | التعليم والتعلم والتقييم | Teaching, learning and assessment | 8 |
| 4 | الطالب والخريجون | Students and graduates | 7 |
| 5 | أعضاء هيئة التدريس والهيئة المعاونة | Faculty and teaching assistants | 7 |
| 6 | الموارد ومصادر التعلم والتسهيلات الداعمة | Resources, learning resources and support facilities | 7 |
| 7 | ضمان وتقويم البرنامج | Programme quality assurance and evaluation | 6 |

**Institutional accreditation standards for faculties and institutes, 3rd edition (July 2015):** 12 standards, 89 indicators, according to the official external-review template [S26]. Filled review reports group them into two parts: *institutional capacity* (القدرة المؤسسية) and *educational effectiveness* (الفاعلية التعليمية) [S28].

| # | Standard (Arabic) | English | Indicators | Part |
|---|---|---|---|---|
| 1 | التخطيط الاستراتيجي | Strategic planning | 7 | Capacity |
| 2 | القيادة والحوكمة | Leadership and governance | 8 | Capacity |
| 3 | إدارة الجودة والتطوير | Quality management and development | 5 | Capacity |
| 4 | أعضاء هيئة التدريس والهيئة المعاونة | Faculty and teaching assistants | 7 | Capacity |
| 5 | الجهاز الإداري | Administrative staff | 4 | Capacity |
| 6 | الموارد المالية والمادية | Financial and material resources | 7 | Capacity |
| 7 | المعايير الأكاديمية والبرامج التعليمية | Academic standards and programmes | 6 | Effectiveness |
| 8 | التدريس والتعلم | Teaching and learning | 11 | Effectiveness |
| 9 | الطالب والخريجون | Students and graduates | 10 | Effectiveness |
| 10 | البحث العلمي والأنشطة العلمية | Research and scientific activities | 8 | Effectiveness |
| 11 | الدراسات العليا | Postgraduate studies | 11 | Effectiveness |
| 12 | المشاركة المجتمعية وتنمية البيئة | Community participation and environmental development | 5 | Capacity |

*The split into capacity and effectiveness is inferred from how review reports are organised [S28]. The template itself lists the 12 standards without grouping them [S26].*

```yaml
levels:
  - { key: part,      label: { en: Part,      ar: محور },  optional: true }   # capacity / effectiveness (institutional only)
  - { key: standard,  label: { en: Standard,  ar: معيار } }
  - { key: indicator, label: { en: Indicator, ar: مؤشر }, scorable: true }
```

### 2.3 Reference sets (NARS)

```yaml
reference_sets:
  - id: nars.medicine
    version: "2nd ed. 2017"
    items: graduate_attributes + academic_reference_standards   # loaded from NAQAAE text
  - id: nars.engineering
    version: "2018"
binding:
  programme_learning_outcomes:
    must_map_to: programme.reference_set
    coverage_rule: "every NARS ARS item covered by ≥1 programme ILO"
```

This creates a capability no ratio-based framework needs: a **curriculum coverage matrix**. The Gap Analyst checks that each programme's intended learning outcomes cover the NARS items for its discipline, and that course specifications and assessment evidence back them up.

### 2.4 Scoring: a three-level judgement with a recommendation, not a formula

NAQAAE's official review template judges every **indicator** and then every **standard** on the same three levels: *met* (مستوفٍ), *partly met* (مستوفٍ جزئياً) and *not met* (غير مستوفٍ). A standard's level is judged from the levels of its indicators [S26]. The panel then gives one of three recommendations: **accredit** (اعتماد), **defer accreditation** (إرجاء اعتماد) or **do not accredit** (عدم اعتماد). The justification is grouped by which standards were met, partly met and not met [S26]. An accredited faculty receives a **five-year validity period** [S28].

None of the documents reviewed states a numeric threshold, such as how many standards must be met for "accredit". The roll-up is a panel judgement. The Pack therefore encodes exactly what's published and keeps the institution's readiness rule separate from the regulator's decision:

```yaml
scoring:
  item:                                   # indicator  [S26]
    strategy: ordinal
    levels: [met, partially_met, not_met]
    require_rationale: true
    require_citations: true
  standard:
    strategy: judgement                   # panel judges the standard from its indicators [S26]
    levels: [met, partially_met, not_met]
    assist: { suggest: "worst_of(indicators) unless all others met", editable: true }
outcomes:                                 # panel recommendation [S26]
  - accredit                              # validity P5Y [S28]
  - defer_accreditation
  - do_not_accredit
decision:
  mode: human_recommendation              # engine does NOT compute the regulator's decision
readiness_rules:                          # tenant-side, advisory, configurable
  - id: ready
    when: count_where(node == 'standard' and level == 'not_met') == 0
          and count_where(node == 'standard' and level == 'partially_met') <= 2
    outcome: ready_for_review
  - id: at_risk
    when: true
    outcome: at_risk
```

**Design choice.** For a framework that relies on judgement, AccredTech OS **doesn't pretend to compute the regulator's decision**. It computes *readiness* and explains it. Agreement between mock and official results is measured per standard: the share of standards where the mock level matched the panel's level. A points gap isn't used.

### 2.5 Lifecycle

```yaml
lifecycle:
  stages:
    - eligibility                 # e.g. IQA unit in place — a mandatory requirement for institutional accreditation [S1]
    - application                 # NAQAAE application form; annual application rules [S6]
    - self_assessment             # self-study using NAQAAE templates [S1]
    - peer_review_visit           # panel from reviewer database; site visit; oral feedback [S1, summary-level]
    - draft_report_verification   # institution verifies factual accuracy [S1, summary-level]
    - board_decision              # [S1, summary-level]
    - monitoring                  # follow-up of improvement plans [S1]
  validity: P5Y                   # renewable five-year cycle [S1]
  conditional: supported          # "Mechanisms and Procedures for Conditional Accreditation" [S6]
```

### 2.6 Submission template

The self-study is where the Narrative Drafter does the heaviest lifting: long Arabic narratives per standard, each claim backed by evidence. The Pack defines sections, required tables (staff–student ratios, graduate outcomes, survey results) and the evidence-index format. The consistency checker compares narrative numbers with bound KPI data.

---

## 3. What the product does for a NAQAAE customer

| Moment | Product behaviour |
|---|---|
| Programme design | NARS coverage matrix per programme; gaps flagged before the self-study starts |
| Self-study | Narrative Drafter writes Arabic sections with inline citations; unsupported sentences flagged "needs evidence" |
| Stakeholder evidence | Survey and feedback evidence bound to standards; "you collected feedback but there is no evidence it was used" findings — matching a weakness flagged at sector level [S1] |
| Visit | Evidence room per panel; interview prep for leadership, staff and students |
| After decision | Panel recommendations become tracked improvement-plan actions, with annual progress reports generated from closure evidence |
| Medical faculties | Same tenant can hold the university hospital's GAHAR Pack; shared controls (staff development, quality system, information management) count for both |

---

## 4. Open items before publishing this Pack

1. Get the official PDFs directly from NAQAAE (its download server blocks automated access) and check them against the university-hosted copies used here. Confirm reuse terms.
2. Confirm whether NAQAAE uses any internal threshold for turning standard-level judgements into "accredit / defer / do not accredit". None is published in the documents reviewed.
3. Confirm the rules in "Mechanisms and Procedures for Conditional Accreditation" and the 2026–2027 application rules [S29]. These are listed but couldn't be downloaded.
4. Confirm the founding instrument wording (Law vs. Presidential Decree No. 82 of 2006).
5. Decide whether pre-university school accreditation is in scope (likely V2+, sold to networks rather than schools).
