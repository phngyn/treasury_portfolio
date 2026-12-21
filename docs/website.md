# Website Development Guide

Implementation notes for the portfolio site scaffolded from `docs/career-map.md`.

## Stack

- **Astro 7 + TypeScript** (static output)
- **Tailwind CSS v4** via `@tailwindcss/vite`
- **MDX** case studies via Astro Content Collections (`src/content.config.ts`)
- **React islands** for interactive components (`WorkflowExplorer.tsx`, `KpiDashboard.tsx`)
- **Recharts** for KPI charts, **Mermaid** for workflow/architecture diagrams
- **Fontsource** variable font: Inter Variable (UI, headings, and data labels, with tabular numerals for figures)

## Commands

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static build to dist/
npm run preview   # preview the production build
npm run check     # astro check (TypeScript + Astro diagnostics)
```

## Project structure

```
src/
  components/           Header, Footer, KpiCard, CaseStudyCard, SectionHeading,
                        Mermaid.astro, WorkflowExplorer.tsx, KpiDashboard.tsx
  content/case-studies/ 5 MDX case studies
  content.config.ts     case study frontmatter schema
  data/
    site.ts             profile, navigation, education, skills
    roles.ts            career timeline + capability cards
    kpis.ts             headline metrics + chart datasets
    systems.ts          systems landscape + Mermaid diagram sources
    fxWorkflow.ts       8-stage FX lifecycle used by WorkflowExplorer
  layouts/BaseLayout.astro
  lib/url.ts            base-path aware href() helper
  pages/
    index.astro
    experience.astro
    case-studies/index.astro
    case-studies/[...slug].astro
    impact.astro
    systems.astro
    about.astro
    404.astro
  styles/global.css     Tailwind theme + prose + Mermaid styles
public/
  favicon.svg, robots.txt, phn_resume.md (copy of root resume for download)
```

## Editing content

- **Metrics / charts:** edit `src/data/kpis.ts`. Chart values are illustrative reconstructions of resume-reported figures — keep the disclaimers in `src/data/kpis.ts`, `impact.astro`, and case study callouts in sync. Automation time savings use ~166 hours per quarter (~2 hrs/day of operational work + ~12 hrs for each month-end close, ~3 closes per quarter).
- **Case studies:** add or edit `.mdx` files in `src/content/case-studies/`. Frontmatter must match the zod schema in `src/content.config.ts` (`title`, `subtitle`, `company`, `role`, `period`, `order`, `featured`, `summary`, `capabilities`, `systems`, `metrics`). Use `<Mermaid chart={...} caption="..." />` and `<WorkflowExplorer client:visible />` inside MDX.
- **FX workflow stages:** edit `src/data/fxWorkflow.ts`.
- **Career timeline:** edit `src/data/roles.ts` (company order is chronological; the experience page renders in reverse chronological order).
- **Resume download:** `public/phn_resume.md` is a copy of `phn_resume.md`; update both when the resume changes.
- **Links:** always wrap internal links with `href()` from `src/lib/url.ts` so GitHub Pages project-site base paths work.

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` builds with:

- `BASE_PATH=/treasury_portfolio/`
- `SITE_URL=https://phngyn.github.io`

To enable it once: push to `main`, then in the GitHub repo open **Settings → Pages** and set **Source** to **GitHub Actions**. The site will publish at `https://phngyn.github.io/treasury_portfolio/`.

For a custom domain later, set `BASE_PATH=/` and `SITE_URL=https://your-domain.com` in the workflow, and add a `public/CNAME` file.

## Publishing guardrails

- Only use resume-reported figures or clearly labeled **illustrative reconstructions**.
- Do not add employer data, screenshots, code, SAP configuration, counterparty terms, or proprietary policy thresholds.
- The interactive walkthroughs (FX lifecycle, diagrams, charts) are reconstructions of scope described in `README.md` and `phn_resume.md`.
