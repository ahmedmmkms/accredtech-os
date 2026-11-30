# AccredTech OS: interactive demo

A clickable, static front-end that walks through the full AccredTech OS experience described in the [PRD](../PRD.md): personas, journeys J1–J4, the agent roster and the Framework Pack model, with **GAHAR**, **NAQAAE** and the **Egypt Government Excellence Award** running side by side on one engine.

No backend, no API keys, no build step. Open `index.html` in a browser, or serve the repository with GitHub Pages.

## Run it

- **Locally:** double-click `demo/index.html`. Everything uses classic scripts, so it works from `file://`.
- **GitHub Pages:** Settings → Pages → *Deploy from a branch* → `main` / root. The demo is then at `https://<user>.github.io/<repo>/demo/`.
- Click **Guided tour** (top bar) for a 13-step walkthrough, about three minutes.

## What's real and what's simulated

| Part | In the demo |
|---|---|
| **Scoring & decision engine** | Real. `assets/js/engine.js` executes each Pack's item strategy (`ratio_threshold`, `judgement`, `rubric`), aggregation and ordered decision rules, and produces the explanation trace, binding constraints, what-if plans and forecasts. Every number on screen is computed. |
| **Framework Packs** | Data files (`pack-gahar.js`, `pack-naqaae.js`, `pack-egea.js`) that follow the case studies: GAHAR's 16 chapters, 80/50 EOC bands, GSR hard stops and four decisions; NAQAAE's 12 institutional standards / 89 indicators and 7 programme standards / 51 indicators with met / partly met / not met judgements; the award's 3 pillars (60/20/20) and 10 criteria. Requirement wording is paraphrased, not the regulators' text. |
| **Pack tests** | Real. Studio → *Tests & validator* runs each Pack's fixtures through the same engine. |
| **AI agents** | Simulated. Each run streams the steps, tool calls, confidence thresholds, human gates and policy-guard blocks defined in [docs/01-agent-architecture.md](../docs/01-agent-architecture.md). No model is called. |
| **Tenant** | Fictional: *Nefertiti University*, with a faculty of medicine (NAQAAE), a 420-bed teaching hospital (GAHAR) and the university itself as a government entity (Excellence Award). People, files and numbers are invented. |

## Screens

| Screen | Shows | PRD refs |
|---|---|---|
| Portfolio overview | Executive view across three frameworks, top risks, evidence reuse, control coverage matrix | P5, FR-P1, FR-P3 |
| Readiness | Score, predicted outcome, rule-by-rule decision trace, binding constraints, forecast, what-if planner, KPI and NARS views | FR-R1, R3, R4, R5 |
| Standards | Pack-defined hierarchy and labels, applicability, Gap Analyst findings with citations | FR-F1, F3, AG-1, AG-6 |
| Evidence library | Import queue run by the Evidence Librarian (OCR, PII redaction, L1 auto-mapping, prompt-injection handling), cross-framework mappings | FR-E1–E7, AG-10 |
| Actions | Kanban sequenced by impact, Action Orchestrator (L2) chasing in Arabic, closure verification that re-scores the item | FR-A1, A3 |
| Self-study | Narrative Drafter in English or Arabic, citations, "needs evidence" flags, consistency checker, approval gate, refusal to fabricate evidence | FR-S1–S4, AG-2 |
| Agent console | Ten agents with autonomy levels, ceilings, on/off switches, manifests, policy-guard test | §11, AG-3, AG-7 |
| Mock survey | Patient tracer / peer-review panel / assessor visit, human confirmation, replayable snapshots | FR-R2, FR-R6 |
| Cycle & obligations | Pack-declared lifecycle and event workflows (GAHAR sentinel event: 48 h / 45 days with live countdown) | FR-X1, X2 |
| Evidence room & audit | Time-boxed read-only room with access log; append-only audit log | FR-V1, FR-AD3 |
| Pack Studio | Scoring DSL, decision rules, lifecycle, tests, validator, Change Watch diff with two-person approval, crosswalks | FR-F2, F5, F6, F8, J4 |
| Evidence-owner app | Two-minute Arabic mobile task for a head nurse; the upload changes the hospital's GSR status live | P4, R8 |

Switch persona (top right) to land on each persona's screen, switch to **العربية** for a fully translated right-to-left interface (every label, requirement, evidence record and agent log has an Arabic version), and toggle dark mode. Add `?lang=ar` to the URL to open straight in Arabic. State resets on reload; *About this demo* → *Reset demo state* also clears it.

## Files

```
demo/
├── index.html
└── assets/
    ├── app.css
    └── js/
        ├── pack-gahar.js     # Framework Packs (data)
        ├── pack-naqaae.js
        ├── pack-egea.js
        ├── tenant.js         # fictional compliance graph: evidence, controls, actions, agents, audit
        ├── engine.js         # deterministic scoring & decision engine
        ├── ui.js             # helpers, charts, agent run streams, i18n
        ├── views-command.js  # overview, readiness, standards
        ├── views-work.js     # evidence, actions, self-study, agents, mock survey
        ├── views-govern.js   # cycle, evidence room & audit, Pack Studio, owner app
        └── app.js            # shell, routing, personas, guided tour
```

## Disclaimer

Concept demo for a portfolio. Not affiliated with or endorsed by NAQAAE, GAHAR or the Ministry of Planning and Economic Development. Framework structures follow public sources cited in the PRD; consult the official documents for authoritative requirements.
