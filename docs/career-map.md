# Career → Portfolio Website Plan

Working planning document mapping `phn_resume.md` (and the detailed scope in `README.md`) to a portfolio website.

---

## 1. Career Map

```mermaid
flowchart LR
    subgraph CF["Cantor Fitzgerald · 2013–2015 · Analyst, Treasury Operations"]
        direction TB
        CF1["Bank account management<br/>200+ accounts, documentation, signatories"]
        CF2["Daily cash operations<br/>reconciliations, wires, payments, funding"]
        CF3["Banking fees & special projects"]
    end

    subgraph IB["Interactive Brokers · 2015–2021 · Lead Project Manager"]
        direction TB
        IB1["Global funding rails<br/>ACH · BACS · SEPA · ISO 20022"]
        IB2["Payment visibility & speed<br/>SWIFT gpi · TCH RTP · bank APIs"]
        IB3["Program delivery<br/>engineering · treasury · sales · legal"]
        IB4["Investment prioritization<br/>ROI · IRR · strategic impact"]
        IB5["Other initiatives<br/>Yodlee IAV · mobile check deposit · IntraFi"]
    end

    subgraph AD["Adobe · 2022–Present · FX & Risk Management / Capital Markets & Investments"]
        direction TB
        AD1["FX risk management<br/>layered cash flow & balance sheet hedging"]
        AD2["Trade execution<br/>spot · forwards · options · NDFs on 360T"]
        AD3["Forecasting & analytics<br/>SQL · Python"]
        AD4["Automation & systems<br/>SAP ECC/S4 · Databases · Bloomberg · Python"]
        AD5["Capital markets<br/>$3B CP program · debt issue & refinance · buybacks"]
        AD6["Leadership & reporting<br/>team of analysts · reporting & close"]
    end

    CF --> IB --> AD
```

### Signature outcomes by role

| Role | Scope | Headline outcomes |
| --- | --- | --- |
| **Cantor Fitzgerald** — Analyst, Treasury Operations | Bank account management, cash operations, reconciliations, payments, reporting | 200+ bank accounts managed end-to-end |
| **Interactive Brokers** — Lead Project Manager | Cross-functional payment & product programs | ACH/BACS/SEPA (ISO 20022), SWIFT gpi, early RTP adopter, ROI/IRR prioritization |
| **Adobe** — Senior Manager, FX & Risk Management | End-to-end FX lifecycle, team leadership, transformation | Layered cash flow hedging supporting smoother, more predictable year-over-year FX P&L; hedge coverage within 5% of target; improved FX OI&E forecast-to-actual variance and attribution; ~166 hrs/quarter saved (~2 hrs/day + ~12 hrs/month-end) via Python automation |
| **Adobe** — Lead Analyst, Capital Markets & Investments | Cash flow forecasting, capital structure, financing, reporting | Supported debt issue and refinance work, including the $3B commercial paper program launch; built cash flow forecasts using direct and indirect methods; built capital allocation models |

---

## 2. Experience → Website Mapping

```mermaid
flowchart LR
    subgraph EXP["Experience Evidence"]
        direction TB
        E_CF["Cantor Fitzgerald<br/>Cash ops · 200+ bank accounts"]
        E_IB["Interactive Brokers<br/>Payment rails · program delivery"]
        E_AD["Adobe<br/>FX hedging · capital markets · automation"]
    end

    subgraph CAP["Capabilities Demonstrated"]
        direction TB
        C_WF["End-to-end workflows"]
        C_KPI["Quantified outcomes"]
        C_AUT["Automation & data"]
        C_PM["Project & program delivery"]
        C_SYS["Systems architecture"]
        C_BIZ["Markets & business acumen"]
        C_OWN["Ownership & leadership"]
    end

    subgraph WEB["Website Modules"]
        direction TB
        W_HOME["Home: impact snapshot"]
        W_TIMELINE["Career timeline"]
        W_CASE["Case studies + workflow diagrams"]
        W_DASH["KPI dashboards"]
        W_AUT["Automation showcase"]
        W_SYS["Systems landscape"]
        W_PLAY["Interactive walkthroughs"]
    end

    E_CF --> C_WF
    E_CF --> C_SYS
    E_CF --> C_OWN

    E_IB --> C_PM
    E_IB --> C_SYS
    E_IB --> C_BIZ
    E_IB --> C_WF

    E_AD --> C_KPI
    E_AD --> C_AUT
    E_AD --> C_BIZ
    E_AD --> C_OWN
    E_AD --> C_PM
    E_AD --> C_WF
    E_AD --> C_SYS

    C_WF --> W_CASE
    C_WF --> W_PLAY
    C_KPI --> W_DASH
    C_KPI --> W_HOME
    C_AUT --> W_AUT
    C_AUT --> W_CASE
    C_PM --> W_TIMELINE
    C_PM --> W_CASE
    C_SYS --> W_SYS
    C_SYS --> W_CASE
    C_BIZ --> W_CASE
    C_BIZ --> W_PLAY
    C_OWN --> W_HOME
    C_OWN --> W_CASE
    C_OWN --> W_TIMELINE
```

### Evidence matrix

| Capability | Proof points from experience | Website module | Interactive idea |
| --- | --- | --- | --- |
| **Diagram workflows** | FX lifecycle (exposure → analytics → hedge recommendation → execution → confirmation/settlement → accounting → reporting); cash flow forecasting process; payment rails; S/4HANA hedge redesign | Case studies | Clickable workflow map (React Flow) with steps, systems, and handoffs |
| **KPI dashboards** | Layered hedging for smoother, more predictable FX P&L; hedge coverage within 5% of target; improved FX OI&E forecast-to-actual variance and attribution; ~166 hrs/quarter saved (~2 hrs/day + ~12 hrs/month-end); $3B CP program | Impact dashboard, Home | Before/after KPI cards; illustrative trend charts |
| **Automation** | Python/SQL forecasting models; SAP ↔ Databases ↔ Bloomberg automation; Excel models converted to SAP-native app; VBA/PowerQuery; SnapLogic; AI / LLMs (ChatGPT, Claude) | Automation showcase | Pipeline architecture diagram; "hours saved" calculator |
| **Project management** | $3B CP launch; S/4HANA hedge redesign; ACH/BACS/SEPA; SWIFT gpi; RTP; Yodlee IAV; mobile check deposit; IntraFi; ROI/IRR prioritization | Career timeline, Case studies | Delivery timeline; prioritization matrix |
| **Systems knowledge** | SAP ECC/S4HANA, SAP Scripting API, 360T, Kyriba, Finastra, Bloomberg, SnapLogic, Databases, AI / LLMs (ChatGPT, Claude) | Systems landscape | Interactive architecture map showing data flows between systems |
| **Business knowledge** | Cash flow & balance sheet hedging, derivatives, capital structure, debt issue & commercial paper, refinance, buybacks, ISO 20022, RTP, in-house banking, transfer pricing, hedge accounting | Case study explainers | Mini walkthroughs (e.g., how hedge coverage is managed) |
| **End-to-end ownership** | Full FX lifecycle ownership; cash flow forecasting, direct and indirect; reporting and close cadence; leading a team of analysts | Flagship "FX lifecycle" case study | Guided lifecycle walkthrough with role and control annotations |

---

## 3. Site Structure (MVP → Full)

| Route | Purpose | Priority |
| --- | --- | --- |
| `/` | Positioning statement, headline metrics, featured case studies, resume link | MVP |
| `/experience` | Interactive career timeline + role detail | MVP |
| `/case-studies/[slug]` | Deep dives: context → workflow diagram → approach → outcomes → systems | MVP (2–3 first) |
| `/systems` | Systems landscape and data-flow architecture | Phase 2 |
| `/impact` | KPI dashboard aggregating outcomes across roles | Phase 2 |
| `/about` | Bio, CFA, education, contact, downloadable resume | MVP |

**Flagship case study candidates**

1. **Layered FX cash flow hedging program** — business context, workflow diagram, governance, KPI impact
2. **Balance sheet hedging redesign for SAP S/4HANA** — migration, system integration, controls
3. **FX exposure forecasting & automation engine** — data pipeline, models, before/after hours saved
4. **$3B commercial paper program support** — capital markets, project delivery, governance
5. **Global payment rails at Interactive Brokers** — ISO 20022, SWIFT gpi, RTP, cross-functional delivery

---

## 4. Recommended Tech Stack

| Layer | Recommendation | Why |
| --- | --- | --- |
| **Framework** | **Astro + TypeScript** | Content-first portfolio: fast static pages, excellent SEO, MDX support; only interactive widgets ship JavaScript ("islands"). Ideal for case studies + embedded dashboards. |
| **Content** | MDX via Astro Content Collections + typed data files (role, KPI, case study schemas) | Write case studies in Markdown; keep metrics in one structured source so dashboard, timeline, and case studies stay in sync. |
| **UI** | Tailwind CSS + shadcn/ui (React islands) | Fast, consistent design system; accessible components; easy to keep a polished finance aesthetic. |
| **Diagrams** | Mermaid for static workflow diagrams (build-time SVG); **React Flow (xyflow)** for one or two interactive workflow/architecture explorers | Mermaid keeps diagrams version-controlled in Markdown; React Flow adds the interactive "show me the flow" feel. |
| **Charts / KPIs** | **Apache ECharts** (or Recharts) in a React island; custom KPI cards | Rich financial charts, tooltips, responsive; ECharts handles larger/complex charts with low effort. |
| **Quality** | ESLint, Prettier, Lighthouse, axe accessibility checks, Playwright smoke tests, GitHub Actions CI | Keeps the site fast, accessible, and regression-free. |
| **Hosting** | GitHub Pages (or Cloudflare Pages / Vercel) + custom domain later | Repo already lives on GitHub; free, simple deploys via Actions. |

**Why Astro over Next.js:** this is a content-and-demonstration site, not a dynamic app with auth/backend. Astro gives better performance and simpler deployment. Choose Next.js only if you later need server-side features, a CMS with live previews, or app-like stateful tools.

**Data-safety guardrail:** all dashboards and walkthroughs should use either already-public resume figures or clearly labeled **illustrative/reconstructed** data — no proprietary employer data, screenshots, or system details. Add a small "Illustrative data" note to every chart.

---

## 5. Next Steps

1. **Content inventory & sanitization pass** — select 3 flagship case studies; for each, draft context, problem, workflow stages, systems touched, outcomes, and what is safe to publish.
2. **Define content schemas** — TypeScript types for `Role`, `CaseStudy`, `KPI`, `SystemNode`, `WorkflowStep`; seed with resume data.
3. **Scaffold the site** — `npm create astro@latest` (TypeScript, Tailwind), set up layout, typography, navigation, and deploy a "hello world" to GitHub Pages to lock in CI/CD early.
4. **Build the MVP** — Home (impact snapshot), Experience timeline, About, and the first case study (FX lifecycle) with a Mermaid workflow diagram and KPI cards.
5. **Add interactivity** — React Flow workflow explorer, KPI dashboard with illustrative data, automation pipeline diagram.
6. **Complete remaining case studies and Systems landscape** — reusable case-study template; cross-link systems ↔ case studies.
7. **Polish & launch** — accessibility, mobile, SEO metadata/OG images, performance budget, analytics, custom domain, resume PDF download.

---

## 6. Implementation Status

MVP scaffold complete — see `docs/website.md` for commands, structure, content editing, and deployment.

- [x] Astro + TypeScript + Tailwind CSS + React islands + MDX
- [x] Typed data modules (`roles`, `kpis`, `systems`, `fxWorkflow`, `site`) and case study content collection schema
- [x] Pages: Home, Experience, Case Studies (5), Impact, Systems, About, 404
- [x] Interactive FX lifecycle explorer (8 stages with inputs, outputs, systems, controls)
- [x] Illustrative KPI dashboard (Recharts) with accessible data tables and sourcing notes
- [x] Mermaid workflow/architecture diagrams (case studies + systems)
- [x] Base-path aware links and GitHub Actions workflow for GitHub Pages
- [ ] Enable GitHub Pages (Settings → Pages → Source: GitHub Actions)
- [ ] Custom domain, OG images, Playwright smoke tests, Lighthouse/axe CI checks
- [ ] Optional: additional interactive simulations (hedge coverage, payment flow)
