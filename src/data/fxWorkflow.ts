export interface WorkflowStage {
  id: string;
  step: number;
  label: string;
  shortLabel: string;
  description: string;
  inputs: string[];
  outputs: string[];
  systems: string[];
  control: string;
}

/**
 * FX lifecycle stages reconstructed from the resume and detailed scope notes
 * in README.md. Presented as an illustrative operating model.
 */
export const fxWorkflowStages: WorkflowStage[] = [
  {
    id: "exposure",
    step: 1,
    label: "Exposure identification",
    shortLabel: "Exposure",
    description:
      "Source balances and business inputs from SAP and translate them into cash flow and balance sheet FX exposures. Covers GL balances, monetary assets and liabilities, chart of accounts, billing, revenue, and expense forecasts.",
    inputs: ["SAP GL balances & chart of accounts", "Monetary assets and liabilities", "Billing, revenue, and expense forecasts"],
    outputs: ["Cash flow exposure profile", "Balance sheet remeasurement exposure"],
    systems: ["SAP S/4HANA", "Python", "SQL"],
    control: "Exposure definitions documented and reconciled to source ledgers.",
  },
  {
    id: "forecast",
    step: 2,
    label: "Forecasting & analytics",
    shortLabel: "Forecast",
    description:
      "Project cash flow and balance sheet exposures using SQL, Pandas, and regression models. Compare projected positions against policy targets and surface coverage gaps before hedges are sized.",
    inputs: ["Exposure profiles", "Bloomberg market data & FX rates", "Historical actuals"],
    outputs: ["Forecasted exposures", "Hedge coverage vs. target", "Variance and attribution analysis"],
    systems: ["SQL", "Python (Pandas)", "Bloomberg", "Tableau"],
    control: "Coverage monitored against policy target (held within 5% of target).",
  },
  {
    id: "recommend",
    step: 3,
    label: "Hedge recommendation",
    shortLabel: "Recommend",
    description:
      "Apply corporate hedging policy and layered program logic to recommend hedge actions. The aim is consistent, policy-aligned sizing and timing rather than ad hoc trade decisions.",
    inputs: ["Forecasted exposures", "Hedge coverage vs. target", "Hedging policy & program layers"],
    outputs: ["Policy-aligned hedge recommendations", "Trade sizing and tenor plan"],
    systems: ["Python", "SQL", "Excel models"],
    control: "Recommendations checked against corporate hedging policy before execution.",
  },
  {
    id: "execute",
    step: 4,
    label: "Trade execution",
    shortLabel: "Execute",
    description:
      "Execute FX trades across spot, forwards, options, and NDFs on 360T in line with corporate hedging policy, turning approved hedge actions into market transactions.",
    inputs: ["Approved hedge recommendations", "Market pricing"],
    outputs: ["Executed trades", "Trade confirms"],
    systems: ["360T", "Bloomberg"],
    control: "Execution against corporate hedging policy and delegated authority.",
  },
  {
    id: "settle",
    step: 5,
    label: "Confirmation & settlement",
    shortLabel: "Settle",
    description:
      "Run confirmation matching and netting logic in Finastra, validate trades against SAP, and apply automated pre-settlement checks on trade positions before settlement and journal entries.",
    inputs: ["Executed trades", "Finastra confirmations", "SAP trade records"],
    outputs: ["Matched / netted confirmations", "Settlement instructions", "Validated positions"],
    systems: ["Finastra", "SAP S/4HANA", "Python"],
    control: "Automated checks on trade positions before settlement and journal entries.",
  },
  {
    id: "account",
    step: 6,
    label: "Accounting & hedge accounting",
    shortLabel: "Account",
    description:
      "Record validated journal entries against SAP, apply hedge accounting, and run OCI amortization and match recognition of hedge P&L against underlying revenue.",
    inputs: ["Settled trades", "Validated positions", "Hedge relationships"],
    outputs: ["Journal entries", "Hedge accounting entries", "OCI amortization & match recognition"],
    systems: ["SAP S/4HANA", "Python"],
    control: "SAP validation and automated checks support entry accuracy and audit trail.",
  },
  {
    id: "report",
    step: 7,
    label: "Performance & P&L reporting",
    shortLabel: "Report",
    description:
      "Track portfolio performance, calculate derivatives mark-to-market, forecast and attribute FX OI&E, and report balance sheet remeasurement — feeding month-end close and quarterly FX reporting.",
    inputs: ["Accounting entries", "Market data", "Trade and position data"],
    outputs: ["Portfolio performance", "Mark-to-market & OCI reporting", "FX OI&E forecast & attribution"],
    systems: ["SAP S/4HANA", "Tableau", "Bloomberg", "Python"],
    control: "Automated reporting from SAP pulls revenue, expense, billing, trade, and hedge data.",
  },
  {
    id: "govern",
    step: 8,
    label: "Governance & close",
    shortLabel: "Govern",
    description:
      "Wrap the lifecycle in recurring governance: month-end close, quarterly FX reporting, executive and Board materials, intercompany and dividend activity, and ongoing documentation of business, technical, and functional requirements.",
    inputs: ["Reconciled positions", "P&L and OCI reporting", "Policy and control documentation"],
    outputs: ["Month-end close packages", "Quarterly FX reporting", "Executive & Board materials"],
    systems: ["Tableau", "SAP S/4HANA", "Python", "Excel"],
    control: "Recurring close calendar, review points, and documented business / technical specifications.",
  },
];
