# AccredTech OS

**An AI-native operating system for accreditation, quality and institutional excellence — designed to adapt to any framework.**

This repository is a product-management case study: a full Product Requirements Document for a concept product, with researched worked examples from three Egyptian frameworks that look nothing alike on the surface:

| Framework | Sector | What makes it a hard test |
|---|---|---|
| **NAQAAE** — National Authority for Quality Assurance and Accreditation of Education | Higher education | Peer-review judgement, narrative self-studies, institutional + programme tracks, discipline reference standards (NARS) |
| **GAHAR** — General Authority for Healthcare Accreditation and Regulation | Healthcare | 16-chapter hierarchy, ratio scoring per evidence item, safety "hard stops", event-driven obligations, tied to Universal Health Insurance rollout |
| **Egypt Government Excellence Award** | Public sector | Weighted pillars (60/20/20), maturity rubrics, results-heavy evidence, competitive ranking, inherited from the UAE excellence model |

The thesis: **every framework is the same machine with different settings** — requirements, evidence, scoring, decisions, cycles. Put the settings in a versioned *Framework Pack*, keep one evidence graph per institution, and make AI agents first-class workflow steps that read, map, judge, draft and chase — with citations and human approval gates.

## Try the demo

[![AccredTech OS demo: portfolio overview across three frameworks](docs/demo-preview-en.png)](https://ahmedmmkms.github.io/accredtech-os/demo/)

**[Open the live demo](https://ahmedmmkms.github.io/accredtech-os/demo/)** ([source](demo/)) — a static, clickable walkthrough of the full product: three Framework Packs (GAHAR, NAQAAE, the Excellence Award) on one engine, readiness with the decision maths shown, a what-if planner, simulated agents with human gates, an Arabic mobile task for evidence owners, and a Pack Studio with live tests. No backend or API keys; it runs from `file://` or GitHub Pages. Start with the **Guided tour** button. Details in [demo/README.md](demo/README.md).

## Read in this order

1. **[PRD.md](PRD.md)** — problem, market, personas, goals and metrics, scope, requirements, roadmap, risks.
2. **[Agent architecture](docs/01-agent-architecture.md)** — how agents live inside workflows, autonomy levels, grounding, evaluation and safety rules.
3. **[Framework adaptation model](docs/02-framework-adaptation-model.md)** — the Framework Pack schema, scoring DSL, decision rules, crosswalks.
4. Case studies — the same schema expressing three different frameworks:
   - [GAHAR](docs/case-studies/gahar.md)
   - [NAQAAE](docs/case-studies/naqaae.md)
   - [Egypt Government Excellence Award](docs/case-studies/egea.md)
5. **[Research sources](docs/research-sources.md)** — 29 cited sources, including official Arabic guides, with confidence ratings and known gaps.

## Highlights for reviewers

- **North-star metric:** *Time-to-Ready* — days from cycle kick-off to a sustained mock-survey score above the framework's threshold.
- **Deterministic scoring, probabilistic judgement:** agents propose item-level judgements with citations; a deterministic engine executes each framework's scoring maths and decision rules, so every status is reproducible.
- **"Evidence once, credit many":** evidence attaches to institutional controls, which map to requirements across frameworks (a university hospital answers to NAQAAE, GAHAR and the excellence award at the same time).
- **Integrity by design:** agents may never create or alter evidence — falsification is grounds for losing accreditation, so the product makes it structurally impossible.
- **Honest research:** every external fact is cited; where public sources were incomplete (e.g. how much each award criterion is weighted, or how GAHAR's "and/or" tier conditions combine), the PRD says so and turns the gap into an open question.

## Status

Concept PRD v1.1 (November 2026) with a clickable [demo](demo/). The demo's scoring engine is real; its agents and tenant data are simulated.

## Disclaimer

AccredTech OS is a fictional product created for a portfolio. It is not affiliated with, endorsed by, or representative of NAQAAE, GAHAR, the Ministry of Planning and Economic Development, or any other body named here. Framework details are summarised from public sources for illustration; consult the official documents for authoritative requirements.
