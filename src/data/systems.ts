export interface SystemGroup {
  label: string;
  description: string;
  items: { name: string; role: string }[];
}

export const systemGroups: SystemGroup[] = [
  {
    label: "ERP & treasury core",
    description: "Systems of record for balances, exposures, journal entries, and treasury operations.",
    items: [
      { name: "SAP ECC / S/4HANA", role: "GL balances, monetary assets and liabilities, chart of accounts, journal entries, hedge accounting" },
      { name: "SAP Scripting API", role: "Programmatic data extraction and workflow triggers" },
      { name: "Kyriba", role: "Treasury management system" },
      { name: "Finastra", role: "FX confirmation matching, netting, and settlement validation" },
    ],
  },
  {
    label: "Execution & market data",
    description: "Where trades are executed and market inputs enter the hedging process.",
    items: [
      { name: "360T", role: "FX trade execution across spot, forwards, options, and NDFs" },
      { name: "Bloomberg", role: "Market data, rates, and FX inputs for analytics and reporting" },
    ],
  },
  {
    label: "Integration & automation",
    description: "The connective layer that moves and transforms data between systems.",
    items: [
      { name: "Python (Pandas)", role: "Exposure models, regression forecasting, automated reports, and workflow orchestration" },
      { name: "SQL", role: "Data extraction, transformation, and exposure analytics" },
      { name: "SnapLogic", role: "Integration pipelines between enterprise systems" },
      { name: "Excel / VBA / PowerQuery", role: "Legacy modeling and analysis tools, progressively converted to SAP-native automation" },
    ],
  },
  {
    label: "Analytics & reporting",
    description: "Turning positions and outcomes into decision-ready reporting.",
    items: [
      { name: "Tableau", role: "FX position dashboards, executive reporting, and automated distribution" },
      { name: "AI / LLMs (Claude, ChatGPT)", role: "Drafting, analysis support, and productivity workflows" },
    ],
  },
];

export const fxDataFlow = `flowchart TB
    S1["1 · SAP S/4HANA<br/>GL · balances · COA"]
    S2["1 · Bloomberg<br/>FX rates & market data"]
    S3["1 · Business inputs<br/>billing & revenue forecasts"]
    B1["2 · Python · SQL · Pandas<br/>exposure models & regression<br/>policy-aligned hedge logic"]
    X1["3 · 360T<br/>spot · forwards · options · NDFs"]
    P1["4 · Finastra<br/>matching & netting"]
    P2["4 · SAP<br/>validation · entries · hedge accounting"]
    R1["5 · Tableau & automated reports<br/>positions · P&L · OCI · OI&E"]
    R2["5 · Executive & Board materials"]

    S1 --> B1
    S2 --> B1
    S3 --> B1
    B1 --> X1
    X1 --> P1
    X1 --> P2
    P1 --> R1
    P2 --> R1
    P2 --> R2

    classDef src fill:#fffdf8,stroke:#c9bea9,color:#0b1d2e
    classDef core fill:#eef2f5,stroke:#c9bea9,color:#0b1d2e
    classDef exec fill:#dcefea,stroke:#8fbfb8,color:#0b1d2e
    classDef report fill:#fffdf8,stroke:#d8b77c,color:#0b1d2e
    class S1,S2,S3 src
    class B1 core
    class X1 exec
    class P1,P2 core
    class R1,R2 report`;

export const paymentsDataFlow = `flowchart TB
    C1["Funding channels<br/>ACH · BACS · SEPA"]
    C2["Funding channels<br/>Real-time payments"]
    M1["ISO 20022 messaging"]
    M2["SWIFT gpi tracking"]
    M3["TCH RTP network<br/>& partner bank APIs"]
    O1["Broader funding options<br/>lower transaction costs"]
    O2["End-to-end payment visibility<br/>& transparency"]

    C1 --> M1
    C1 --> M2
    C2 --> M3
    M1 --> O1
    M3 --> O1
    M2 --> O2
    M3 --> O2

    classDef chan fill:#fffdf8,stroke:#c9bea9,color:#0b1d2e
    classDef rail fill:#eef2f5,stroke:#c9bea9,color:#0b1d2e
    classDef out fill:#dcefea,stroke:#8fbfb8,color:#0b1d2e
    class C1,C2 chan
    class M1,M2,M3 rail
    class O1,O2 out`;
