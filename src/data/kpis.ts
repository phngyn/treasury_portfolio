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
    value: "$43M",
    label: "Q1 2025 OCI contribution",
    detail: "Layered cash flow hedging strategy, up from $8M in the prior-year period",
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
    value: "$500K",
    label: "OI&E forecast-to-actual variance",
    detail: "Narrowed from a $5M band to $500K",
    source: "Adobe · FX & Risk Management",
    featured: true,
  },
  {
    value: "~74 hrs",
    label: "Automated time savings per month",
    detail: "~2 hours/day of operations work plus ~72 hours each month-end close",
    source: "Adobe · FX & Risk Management",
    featured: true,
  },
  {
    value: "$3B",
    label: "Commercial paper program launched",
    detail: "Supported by a revolving credit facility with 2x capacity",
    source: "Adobe · Capital Markets & Investments",
  },
  {
    value: "200+",
    label: "Bank accounts managed",
    detail: "End-to-end account opening, maintenance, signatories, and reporting",
    source: "Cantor Fitzgerald · Treasury Operations",
  },
];

export const ociComparison = [
  { period: "Q1 2024", contribution: 8, fill: "#c9bea9" },
  { period: "Q1 2025", contribution: 43, fill: "#0e6b63" },
];

export const varianceReduction = [
  { stage: "Before redesign", band: 5.0, fill: "#c9bea9" },
  { stage: "After redesign", band: 0.5, fill: "#9d722e" },
];

export const automationSavings = [
  { area: "Daily operations", hoursPerMonth: 44, note: "~2 hrs/day × ~22 business days", fill: "#0e6b63" },
  { area: "Month-end close", hoursPerMonth: 72, note: "~72 hrs each month-end close", fill: "#9d722e" },
];

export const chartNotes = [
  "All figures are drawn from resume-reported outcomes and are presented as illustrative reconstructions — not actual employer data or reporting.",
];
