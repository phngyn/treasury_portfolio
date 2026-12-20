export interface Position {
  title: string;
  summary: string;
  outcomes: string[];
  scope: string[];
}

export interface CompanyRole {
  company: string;
  location: string;
  period: string;
  tenure: string;
  tagline: string;
  capabilities: string[];
  positions: Position[];
}

export const roles: CompanyRole[] = [
  {
    company: "Cantor Fitzgerald",
    location: "New York, NY",
    period: "Aug 2013 – Sep 2015",
    tenure: "2 yrs 2 mos",
    tagline: "Treasury operations foundation: banking structure, cash movement, and controls.",
    capabilities: ["Treasury Operations", "Bank Account Management", "Cash Management"],
    positions: [
      {
        title: "Analyst, Treasury Operations",
        summary:
          "Managed the operational core of corporate cash — bank account infrastructure, daily cash management, reconciliations, payments, and reporting.",
        outcomes: [
          "Managed end-to-end account opening and maintenance for a portfolio of 200+ bank accounts, coordinating documentation, approvals, signatories, and ongoing reporting.",
          "Executed daily cash management activities, including reconciliations, payments, and financial reporting.",
        ],
        scope: ["Bank account management", "Banking fees", "Cash operations, reconciliation, wires, funding", "Special projects"],
      },
    ],
  },
  {
    company: "Interactive Brokers Group",
    location: "Greenwich, CT",
    period: "Oct 2015 – Dec 2021",
    tenure: "6 yrs 3 mos",
    tagline: "Cross-functional delivery of global payment rails and client funding capabilities.",
    capabilities: ["Program Delivery", "Payments Infrastructure", "Vendor & Partner Management"],
    positions: [
      {
        title: "Lead Project Manager",
        summary:
          "Delivered payment and funding initiatives across engineering, treasury, sales, and legal — expanding how clients could move money globally and improving payment transparency.",
        outcomes: [
          "Expanded global client funding through ACH, BACS, and SEPA integrations built on ISO 20022 messaging, broadening funding options and reducing transaction costs.",
          "Implemented SWIFT gpi to deliver end-to-end payment tracking, transparency, and transaction visibility.",
          "Enabled real-time payments through The Clearing House RTP network and partner bank APIs as an early adopter.",
          "Partnered with engineering, treasury, sales, and legal teams to deliver payment initiatives, prioritizing investments by ROI, IRR, and strategic impact.",
        ],
        scope: [
          "Automated workflows",
          "Project management",
          "Yodlee instant account verification",
          "Mobile check deposit",
          "Low-value payments",
          "SWIFT gpi",
          "IntraFi Promontory FDIC insurance",
        ],
      },
    ],
  },
  {
    company: "Adobe Inc.",
    location: "San Jose, CA",
    period: "Jan 2022 – Present",
    tenure: "4+ yrs",
    tagline: "End-to-end ownership of FX risk, treasury automation, and capital markets programs.",
    capabilities: ["FX Risk Management", "Capital Markets", "Automation & Analytics", "Team Leadership"],
    positions: [
      {
        title: "Senior Manager, FX & Risk Management",
        summary:
          "Owns the end-to-end FX lifecycle — exposure identification, forecasting, hedge strategy, trade execution, settlement, accounting, and reporting — while automating the workflows behind it and leading a team of analysts.",
        outcomes: [
          "Designed and implemented a layered cash flow hedging strategy, contributing $43M to OCI in Q1 2025 versus $8M in the prior-year period.",
          "Redesigned the balance sheet hedging framework for the SAP S/4HANA migration, covering exposure identification, automated analytics, reporting, and hedge execution.",
          "Execute FX trades across spot, forwards, options, and NDFs on 360T in line with corporate hedging policy.",
          "Built forecasting models in SQL, Pandas, and regression to project cash flow and balance sheet exposures, holding hedge coverage within 5% of target and narrowing OI&E forecast-to-actual variance from a $5M band to $500K.",
          "Automated end-to-end workflows across SAP, Tableau, and Bloomberg in Python, saving ~2 hours of daily operations work and ~72 hours each month-end close.",
          "Lead a team of analysts covering FX settlement and confirmations, portfolio performance tracking, accounting entries, month-end reporting, intercompany transactions, and dividends.",
        ],
        scope: [
          "FX exposure identification, hedging, and P&L impact forecasting",
          "SAP data sourcing: chart of accounts, monetary assets and liabilities, GL balances",
          "Exposure management models, automated position reporting, and policy-aligned hedge recommendations",
          "Trade execution on 360T across spot, forwards, options, and NDFs",
          "Confirmations and settlement with matching and netting logic in Finastra, SAP validation, and automated pre-settlement checks",
          "Hedge accounting, P&L reporting, and OCI amortization / match recognition",
          "Balance sheet hedging, cash flow hedging, billing forecasting, FX OI&E attribution, and balance sheet remeasurement",
          "Derivatives mark-to-market, quarterly FX reporting, and automated reporting across revenue, expense, billing, and hedges",
          "Merchant acquirers and fees, intercompany funding, transfer pricing, and in-house banking",
          "Technical transformation: converting Excel models into an SAP-native application; business, technical, and functional specifications",
        ],
      },
      {
        title: "Lead Analyst, Capital Markets & Investments",
        summary:
          "Supported capital allocation and financing decisions through forecasting models, capital structure analysis, and Board-level reporting — including the launch of Adobe's commercial paper program.",
        outcomes: [
          "Led the launch of a $3B commercial paper program supported by a revolving credit facility with 2x capacity.",
          "Owned the end-to-end quarterly cash forecast, including stakeholder data collection, methodology development, variance analysis, and executive presentations.",
          "Built and maintained financial models supporting capital allocation decisions: interest income and expense, capital structure optimization, share count forecasting, share repurchases, and scenario analysis.",
          "Prepared executive and Board of Directors materials on cash forecasts, capital structure, and financing strategy.",
        ],
        scope: [
          "Cash flow forecasting, direct and indirect methods",
          "Share count modeling and forecasting",
          "Share repurchase modeling and forecasting",
          "Capital structure analysis and presentations",
          "Commercial paper and revolving credit facility",
          "Debt raise and capital markets",
        ],
      },
    ],
  },
];

export interface Capability {
  title: string;
  description: string;
  evidence: string[];
}

export const capabilities: Capability[] = [
  {
    title: "End-to-end ownership",
    description:
      "Runs the full FX lifecycle as one connected system — from exposure data in SAP through hedge execution, settlement, accounting, and executive reporting.",
    evidence: ["FX lifecycle design", "Quarterly cash forecast ownership", "Board & executive reporting"],
  },
  {
    title: "Workflow & systems design",
    description:
      "Maps how data, decisions, and controls move across SAP, 360T, Finastra, Tableau, Bloomberg, and banking partners — then removes friction.",
    evidence: ["S/4HANA balance sheet hedging redesign", "Finastra matching & netting logic", "In-house banking & intercompany"],
  },
  {
    title: "Automation & quantitative modeling",
    description:
      "Builds Python, SQL, and Pandas tools that forecast exposures, recommend policy-aligned hedges, and automate reporting and close activities.",
    evidence: ["Regression-based exposure forecasts", "SAP ↔ Tableau ↔ Bloomberg automation", "Excel models converted to SAP-native app"],
  },
  {
    title: "Capital markets & business judgment",
    description:
      "Connects treasury operations to financing strategy, liquidity, and capital allocation — from commercial paper to share repurchases.",
    evidence: ["$3B commercial paper program", "Revolver with 2x capacity", "Capital structure & buyback modeling"],
  },
  {
    title: "Program & project delivery",
    description:
      "Aligns engineering, treasury, sales, legal, and banking partners to ship payment and transformation initiatives, prioritized by ROI and strategic impact.",
    evidence: ["ISO 20022 funding rails", "SWIFT gpi & RTP adoption", "SAP S/4HANA migration support"],
  },
  {
    title: "Leadership & communication",
    description:
      "Leads analysts and communicates complex market and liquidity positions clearly to executives, the Board, and cross-functional stakeholders.",
    evidence: ["Team of analysts across FX operations", "Board & executive materials", "Cross-functional program delivery"],
  },
];
