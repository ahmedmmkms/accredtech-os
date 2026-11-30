# Case study: Egypt Government Excellence Award as a Framework Pack

*Part of the [AccredTech OS PRD](../../PRD.md). Sources are cited as `[S#]`; see [research-sources.md](../research-sources.md). Status: draft v1.0, 27 Nov 2026.*

**Why the excellence award is a good test of the platform:** it is not accreditation at all. There is no pass/fail; entities are **assessed against a weighted excellence model and ranked** within categories, every year. Evidence is mostly **results and KPIs** rather than policies. And the model descends from another country's framework (the UAE Government Excellence Model), which shows how Packs can **inherit** from a parent model and diverge. If AccredTech OS can serve this, it serves EFQM-style, Baldrige-style and national quality awards too.

---

## 1. Framework at a glance

| Item | What the sources say |
|---|---|
| Owner | Ministry of Planning and Economic Development, initiative launched in 2018 [S14]; current ministry name and leadership per 2026 coverage [S13] |
| Origin | A 2018 MoU between Egypt's Ministry of Planning and the UAE Prime Minister's Office on government performance; the award adopted the UAE's fourth-generation excellence model rather than EFQM, which was seen as designed for the private sector [S14] |
| Model | Three main pillars: **Vision Achievement**, **Innovation**, **Enablers** [S14][S23]. Criteria referenced in ministry communications include contribution to Egypt Vision 2030, "seven-star" services, e- and smart government, and an innovation hub [S15] |
| Weights | **Confirmed in the award's official guide** (*دليل المؤسسة الحكومية المتميزة*, published on egea.gov.eg): Vision Achievement (تحقيق الرؤية) **60%**, Innovation (الابتكار) **20%**, Enablers (الممكنات) **20%** [S23]. This is the same split as the parent UAE model [S17] |
| Criteria | Ten main criteria [S23]: (1) Egypt Vision 2030, (2) Main functions, (3) Seven-star services, (4) E-/smart government, all under Vision Achievement; (5) Future foresight, (6) Innovation management, under Innovation; (7) Human capital, (8) Assets and resources, (9) Governance, (10) **Risk management and business continuity**, under Enablers. Criterion 10 is an Egyptian addition. The UAE model has nine criteria [S17] |
| Sub-criteria | Each criterion has numbered sub-criteria (e.g. 1-1 Planning and following up implementation of Egypt Vision 2030; 1-3 Designing and managing services; 1-10 Designing and applying a risk-management framework). Each sub-criterion is split into **(a) capabilities** and **(b) achievements and results**, including stakeholder-opinion measures [S23] |
| Per-criterion weights & scale | Not found. The readable part of the guide gives no points per criterion and no numeric scale. It describes assessment as determining a **maturity level** that runs from "beginning of the road" to "advanced levels" [S23] |
| Service-unit category | A separate guide for service units (*دليل الوحدة الحكومية المتميزة في تقديم الخدمات*, 2nd ed. 2020) adapts the UAE **Global Star Rating** system: **7 axes and 30 sub-axes**. The axes are strategic alignment and leadership, customer focus, services and channels, customer experience, service efficiency and innovation, HR empowerment, and integrated technology [S24] |
| Assessment lens (parent model, consistent with the Egyptian guide's capabilities/results split) | Two sections: **Capabilities** (effectiveness, efficiency, learning and development) and **Results** (comprehensiveness and usability, achievement of results, performance development, leading position) [S17] |
| Categories | About 15 institutional and individual categories in the 2026 (fifth) cycle, including new categories for health directorates, best entity supporting people with disabilities, best joint project, and best head of authority [S13]; earlier coverage cited 20 categories including local units, women's empowerment, outstanding leaders, best civil servant, and best government team [S15] |
| Cycle | Annual [S14][S16]; 2026 cycle: electronic applications in May–June, desk reviews, field visits and judging July to mid-September [S13] |
| Participation | Mandatory for selected entity categories under a 2019 ministerial decree [S14]; long-term target universe of 33 ministries, 63 economic authorities, 107 service authorities, 27 governorates and 27 universities [S14] |
| Process maturity | Fully electronic submission, assessment, jury and reporting platform; assessor competency manual and capacity-building programme [S14]; assessors need relevant certification and 5–7 years' experience [S16] |

---

## 2. Mapping the award to the Pack

### 2.1 Inheritance: parent model + national profile

```yaml
# gem.uae@2018 (parent model, structure only) [S17]
id: gem.uae
version: "2.0-2018"
pillars:
  - { code: VA,  title: Vision Achievement, weight: 60, criteria: [national_agenda, main_functions, seven_star_services, smart_government] }
  - { code: INN, title: Innovation,         weight: 20, criteria: [future_shaping, innovation_management] }
  - { code: ENB, title: Enablers,           weight: 20, criteria: [human_capital, assets_and_resources, governance] }
```

```yaml
# egea.entity@2026 (national profile) [S23]
id: egea.entity
version: "2026"
extends: gem.uae@2.0-2018
overrides:
  pillars.VA.criteria:
    replace: national_agenda
    with: egypt_vision_2030                      # المعيار الأول: رؤية مصر 2030
  pillars.ENB.criteria:
    append: risk_management_and_business_continuity   # المعيار العاشر, Egypt-specific
  pillars.*.weight: inherit                      # 60 / 20 / 20 confirmed in the official guide
  criteria.*.weight:
    status: unconfirmed                          # not published in readable sources; equal split as default
  subcriteria.*.parts: [capabilities, achievements_and_results]
categories:
  - ministry
  - governorate
  - service_authority
  - economic_authority
  - university
  - health_directorate                           # new in 2026 [S13]
  - local_unit                                   # town / city / district / village [S15]
individual_awards: [outstanding_leader, best_civil_servant, best_government_team, best_head_of_authority]
```

```yaml
# egea.service-unit@2020: a second Pack for the service-unit category [S24]
id: egea.service-unit
extends: star-rating.uae                         # Global Star Rating lineage
axes: [strategic_alignment_and_leadership, customer_focus, services_and_channels,
       customer_experience, service_efficiency_and_innovation, hr_empowerment, integrated_technology]
subaxes: 30
weights: { status: unconfirmed }
```

**Why inheritance matters:** national excellence awards across the region share ancestry (EFQM, the UAE model). Pack inheritance lets AccredTech OS author a parent model once and ship national profiles as small overrides — and lets the Change Watch agent show exactly where a national award diverges when either side updates.

### 2.2 Scoring: maturity rubrics on capabilities and results

```yaml
scoring:
  item:
    strategy: rubric
    dimensions:
      capabilities: [effectiveness, efficiency, learning_and_development]          # [S17]
      results:      [comprehensiveness_usability, achievement, performance_development, leading_position]  # [S17]
    levels:                        # illustrative 5-level maturity scale; replace with official scale
      - { level: 1, label: Initial,    pct: 0  }
      - { level: 2, label: Developing, pct: 25 }
      - { level: 3, label: Established,pct: 50 }
      - { level: 4, label: Advanced,   pct: 75 }
      - { level: 5, label: Leading,    pct: 100 }
  aggregate:
    criterion: { fn: mean, of: [capabilities, results] }
    pillar:    { fn: mean, of: criterion }
    overall:   { fn: weighted_mean, of: pillar, weights: { VA: 60, INN: 20, ENB: 20 } }   # confirmed [S23]
outcomes:
  type: ranking                       # competitive, per category
  bands: [winner, distinguished, participant]   # illustrative
```

Key difference from GAHAR and NAQAAE: the outcome is **relative** (ranked within a category). The readiness dashboard therefore shows *score trajectory and gap to a target band* instead of a predicted pass/fail, and the Readiness Forecaster can use prior-cycle scores as the benchmark.

### 2.3 Evidence: results first

| Evidence type | Example | Bound to |
|---|---|---|
| KPI series with targets | Service delivery time, citizen satisfaction, digital transaction share | Vision Achievement criteria (results) |
| Initiative records | Innovation projects with outcome measures | Innovation pillar |
| Policies and plans | Strategy, HR development plan, governance charter | Enablers (capabilities) |
| Benchmarks | Comparison with peer entities | "Leading position" results dimension |

The KPI Sentinel and the `kpi_target` item strategy matter most here; the Narrative Drafter assembles the electronic application around KPI evidence and initiative case studies.

### 2.4 Lifecycle

```yaml
lifecycle:
  cadence: annual
  stages:
    - registration_and_category_selection
    - self_assessment                       # internal, using the rubric
    - electronic_application                # May–June in the 2026 cycle [S13]
    - desk_review                           # July–Sept [S13]
    - field_visit                           # July–Sept [S13]
    - jury_and_results                      # announced after judging [S13]
    - feedback_report_and_improvement       # lessons learned after each cycle [S14]
```

---

## 3. What the product does for an EGEA participant

| Moment | Product behaviour |
|---|---|
| Category selection | Shows criteria, weights and evidence expectations for the chosen category |
| Data collection | Directorates submit KPIs and initiatives through two-minute mobile tasks; owners chased by the Action Orchestrator |
| Self-assessment | Rubric scoring per criterion with capability/result split; gap to the target band per pillar |
| Application | Narrative Drafter assembles the electronic application in Arabic with KPI tables and evidence index |
| Field visit | Leader briefing packs; evidence room; likely assessor questions per criterion |
| After results | Feedback report converted into next cycle's improvement backlog; year-on-year trend |
| Overlap | A health directorate's GAHAR PHC evidence (training, service standards, patient feedback) is reused through crosswalks; a university reuses NAQAAE governance and quality-system evidence |

---

## 4. Research notes and open items

1. **Pillar weights are confirmed** at 60/20/20 from the official guide [S23]. **Weights per criterion and the numeric maturity scale are still unconfirmed.** The text of the guide that could be read gives neither. The Pack splits weight equally within each pillar by default and flags this in the UI. The maturity levels shown in 2.2 are illustrative.
2. The parent UAE model has since evolved (GEM 2.1 uses the pillars "Distinctive value", "Vision realisation" and "Enablers" [S18]). The Egyptian profile may or may not follow; Change Watch tracks both.
3. Category counts differ across years (20 in 2023 coverage [S15]; about 15 in 2026 [S13]); Packs are versioned per cycle.
4. Research on the award's critical success factors (leadership first, then performance management system, human assets, culture, excellence model) comes from a small survey co-authored by a ministry staff member [S14]; treat as directional.
