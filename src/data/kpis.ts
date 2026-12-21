export interface HeadlineKpi {
  value: string;
  label: string;
  detail: string;
  source: string;
  featured?: boolean;
}

/**
 * Resume-reported outcomes. Visualizations built from these values are
 * illustrative reconstructions — not actual employer reporting.
 */
export const headlineKpis: HeadlineKpi[] = [
  {
    value: "FX P&L",
    label: "Smoother, more predictable results",
    detail: "Layered cash flow hedging designed to offset FX volatility and support cross-functional finance goals",
    source: "Adobe · FX & Risk Management",
    featured: true,
  },
  {
    value: "≤5%",
    label: "Hedge coverage vs. target",
    detail: "Forecasting models hold coverage within 5% of target",
    source: "Adobe · FX & Risk Management",
    featured: true,
  },
  {
    value: "Attribution",
    label: "FX OI&E forecasting & attribution",
    detail: "Improved forecast-to-actual variance and attribution, strengthening the balance sheet hedging strategy",
    source: "Adobe · FX & Risk Management",
    featured: true,
  },
  {
    value: "~166 hrs",
    label: "Automated time savings per quarter",
    detail: "~2 hours/day of operations work (~65 business days) plus ~4 hours/day over 3 days each month-end close (×3)",
    source: "Adobe · FX & Risk Management",
    featured: true,
  },
  {
    value: "$3B",
    label: "Commercial paper program supported",
    detail: "Supported the launch; backed by a revolving credit facility with 2x capacity",
    source: "Adobe · Capital Markets & Investments",
  },
  {
    value: "200+",
    label: "Bank accounts managed",
    detail: "End-to-end account opening, maintenance, signatories, and reporting",
    source: "Cantor Fitzgerald · Treasury Operations",
  },
];

/**
 * Illustrative only — indexed shapes, not employer data or actual results.
 * Shows the intended effect of a layered program: lower, smoother FX-driven
 * variability versus an unhedged profile.
 */
export const fxVolatilityIllustration = [
  { period: "Year 1", unhedged: 12, hedged: 4 },
  { period: "Year 2", unhedged: 4, hedged: 2 },
  { period: "Year 3", unhedged: 15, hedged: 5 },
  { period: "Year 4", unhedged: 3, hedged: 1 },
  { period: "Year 5", unhedged: 10, hedged: 3 },
];

export const attributionFlow = [
  {
    step: "01",
    title: "Forecast FX OI&E",
    detail: "Project operating income and expense impacts from FX exposures.",
  },
  {
    step: "02",
    title: "Compare to actuals",
    detail: "Measure forecast-to-actual variance through the reporting cycle.",
  },
  {
    step: "03",
    title: "Attribute the variance",
    detail: "Explain drivers across exposures, rates, and timing.",
  },
  {
    step: "04",
    title: "Refine the strategy",
    detail: "Feed attribution into balance sheet hedging decisions.",
  },
];

export const automationSavings = [
  { area: "Daily operations", hoursPerQuarter: 130, note: "~2 hrs/day × ~65 business days", fill: "#0b6b4f" },
  { area: "Month-end close", hoursPerQuarter: 36, note: "~4 hrs/day × 3 days × 3 closes", fill: "#8ab3a3" },
];

export const chartNotes = [
  "Automation figures are drawn from resume-reported outcomes. FX P&L and attribution visuals are illustrative reconstructions — not employer data or reporting.",
];
