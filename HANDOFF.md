# HANDOFF

_Last updated: 2026-12-20. Verified against git state and source files, not memory._

## 1. Goal

A public portfolio site for Phuong H. Nguyen, CFA (Astro 7.5.2, static, GitHub Pages), grounded strictly in `phn_resume.md` and `README.md`. Recent work is **content accuracy/sanitization**, not new features.

**Done looks like:** all wording edits live on `main`, GitHub Actions deploy is green, and the published site at <https://phngyn.github.io/treasury_portfolio/> shows the corrected copy with no leftover inaccurate strings.

## 2. Current state

**Working:** site builds and runs cleanly; all content edits for this round are applied in the working tree.

- Branch `main`, HEAD `4d32c26` ("Update GitHub Pages actions for Node 24 runners"), remote `origin` = `https://github.com/phngyn/treasury_portfolio.git`.
- Live site returns HTTP 200, but it was built from `4d32c26` and therefore **does not yet contain the pending edits**.
- `npm.cmd run check` -> 0 errors / 0 warnings / 0 hints. `npm.cmd run build` -> 12 pages. Both re-run after the final edit.
- Dev server running: `http://localhost:4321` (pid 7328, background).
- **19 modified tracked files, uncommitted and unpushed:**
  `README.md`, `phn_resume.md`, `public/phn_resume.md`, `docs/career-map.md`, `docs/website.md`,
  `src/components/KpiDashboard.tsx`, `src/data/{kpis,roles,site,systems,fxWorkflow}.ts`,
  `src/pages/{index,impact,about,systems}.astro`,
  `src/content/case-studies/{fx-forecasting-automation,layered-fx-cash-flow-hedging,balance-sheet-hedging-s4hana,commercial-paper-program}.mdx`.

**Half-finished:** nothing structural. Only review -> commit -> push remains.

**Broken:** nothing known. No console errors or horizontal overflow on `/`, `/impact`, `/experience/`, `/about/`, `/systems/`, `/case-studies/*` when spot-checked.

## 3. Key decisions (do not relitigate)

- **Astro + Tailwind v4 + React islands (Recharts, Mermaid) + MDX collections.** Chosen for static output on GitHub Pages with a few interactive charts. Rejected a full SPA/Next.js: no need for a server or heavy JS on a resume site.
- **Data modules in `src/data/*` are the single source of truth** for KPIs, roles, systems, workflow stages. Pages/components read from them so one edit propagates.
- **All charts/diagrams are labeled illustrative reconstructions**, never real employer data or screenshots. Kept in `src/data/kpis.ts`, `impact.astro`, and case-study callouts.
- **Automation savings expressed per quarter, not per month.** Basis: ~2 hrs/day x ~65 business days = 130 hrs, plus ~4 hrs/day x 3 days x 3 month-end closes = 36 hrs -> **~166 hrs/quarter**. Rejected the earlier ~346 hrs figure (it wrongly assumed 72 hrs per month-end close) and the earlier ~74 hrs/month framing.
- **No executive/Board presentation claims; no Pandas.** Reporting language generalized to "reporting", "close packages", "decision-ready reporting". Python and SQL retained.
- **Commercial paper program framed as "supported", not "led"** (title, summaries, KPI label, impact ledger, resume/README/docs).
- **Dollar figures from earlier rounds stay removed:** no $43M/$8M OCI amounts, no $500K OI&E variance, no $5M band. Generalized to "smoother, more predictable year-over-year FX P&L" and "improved FX OI&E forecast-to-actual variance and attribution".

## 4. Next steps (in order)

1. Review the changes at `http://localhost:4321` (dev server already running).
2. If approved, commit the 19 files with a message like `Correct automation savings and sanitize reporting language`, then `git push origin main`.
3. Watch the "Deploy to GitHub Pages" Action and confirm the published site reflects the edits (KPI `~166 hrs`, CP title "Supporting a $3B commercial paper program").
4. Optional cleanup: `docs/website.md` line 56 and `src/pages/impact.astro` line 119 use ASCII `x` where the rest of the repo uses `×`. Cosmetic only.

## 5. How to run and test

PowerShell on Windows; use `npm.cmd`/`npx.cmd` (see Gotchas).

```powershell
npm.cmd install                 # once
npx.cmd astro dev --background  # http://localhost:4321
npx.cmd astro dev status        # logs | stop
npm.cmd run check               # astro check - expect 0/0/0
npm.cmd run build               # expect "12 page(s) built"
npx.cmd astro preview           # serve dist/
```

- Node `>=22.23.4` (local: v26.7.0, npm 11.19.0). CI uses Node 24 with `npm ci` (so `package-lock.json` must stay committed).
- Production build env: `BASE_PATH=/treasury_portfolio/`, `SITE_URL=https://phngyn.github.io`. Set in `.github/workflows/deploy.yml`; local dev works without them.
- No tests, fixtures, env vars, or secrets. Verification is `astro check` + `astro build` + browser inspection.
- Slow/flaky: none. `astro check` takes a few seconds; the first dev-server request after a restart can take ~1-2 s.

## 6. Gotchas

- `npm.ps1` is blocked by execution policy -> always `npm.cmd` / `npx.cmd` in PowerShell.
- **Recharts/Mermaid islands are `client:visible`**: they render nothing until scrolled into view. Scroll to the section and wait ~2 s before asserting on `.recharts-surface` or `pre.mermaid svg`. Full-page screenshots are glitchy; use viewport screenshots.
- The automation chart's Y-axis domain/ticks are hardcoded (`[0, 160]` / `[0, 40, 80, 120, 160]`) and must be updated if the 130/36 values change.
- `public/phn_resume.md` is a **copy** of `phn_resume.md` (hashes currently match). After editing the root resume, re-run `Copy-Item phn_resume.md public\phn_resume.md -Force`.
- Git warns "LF will be replaced by CRLF" on nearly every file. Benign; do not "fix" line endings.
- Case-study frontmatter must satisfy the zod schema in `src/content.config.ts` or the build fails.
- `dist/` and `.astro/` are gitignored; CI rebuilds from source.
- The KPI "~166 hrs" number must stay consistent across `src/data/kpis.ts`, `KpiDashboard.tsx`, `impact.astro`, three case studies, `roles.ts`, `README.md`, `phn_resume.md`, `public/phn_resume.md`, and both docs files.

## 7. Open questions

1. **Approve commit + push?** Nothing has been committed since `4d32c26`; the user asked to review first.
2. Preferred commit message (one commit for everything vs. split content edits from docs/resume sync)?
3. Keep the `~4 hrs/day x 3 days` month-end framing, or shorten to `~12 hrs/month-end` in visible copy? (Currently spelled out for transparency.)

## 8. Bootstrap prompt

> Continue work on the treasury portfolio at `C:\Users\phuong\treasury_portfolio` (Astro 7.5.2, GitHub Pages). Read `HANDOFF.md` first. A content-accuracy round is complete in the working tree but uncommitted: automation savings corrected to ~166 hrs/quarter (130 daily + 36 month-end), Pandas removed, executive/Board presentation claims removed, and the $3B commercial paper program reworded from "led" to "supported". Verify with `npm.cmd run check` and `npm.cmd run build`, review at `http://localhost:4321`, then commit and push to `main` once I approve. Do not reintroduce the old ~346/~74 hrs figures, Pandas, or Board/executive wording.
