import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { automationSavings, ociComparison, varianceReduction } from "../data/kpis";

interface BarShapeProps {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  payload?: { fill?: string };
}

function RoundedBar({ x = 0, y = 0, width = 0, height = 0, payload }: BarShapeProps) {
  const fill = payload?.fill ?? "#0e6b63";
  const rx = Math.min(6, Math.abs(width) / 2, Math.abs(height) / 2);
  return <rect x={x} y={y} width={width} height={height} rx={rx} fill={fill} />;
}

interface TooltipEntry {
  name?: string;
  value?: number | string;
  payload?: {
    fill?: string;
    period?: string;
    stage?: string;
    area?: string;
    note?: string;
    contribution?: number;
    band?: number;
    hoursPerMonth?: number;
  };
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: TooltipEntry[];
}

function ChartTooltip({ active, payload }: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0];
  const data = item.payload;
  const label = data?.period ?? data?.stage ?? data?.area ?? "";
  const suffix = data?.note ? "" : data?.hoursPerMonth !== undefined ? " hrs / month" : "M";
  const prefix = data?.hoursPerMonth !== undefined ? "" : "$";

  return (
    <div className="rounded-lg border border-line bg-card px-3 py-2 text-xs shadow-card">
      <p className="font-semibold text-ink">{label}</p>
      <p className="mt-0.5 font-mono text-[0.72rem] text-ink-muted">
        {prefix}
        {item.value}
        {suffix}
      </p>
      {data?.note && <p className="mt-1 max-w-[190px] text-[0.68rem] leading-snug text-muted">{data.note}</p>}
    </div>
  );
}

const axisTick = { fill: "#586573", fontSize: 11, fontFamily: "JetBrains Mono Variable, monospace" };

function ChartCard({
  title,
  subtitle,
  note,
  children,
  table,
}: {
  title: string;
  subtitle: string;
  note: string;
  children: React.ReactNode;
  table: { label: string; value: string }[];
}) {
  return (
    <div className="flex flex-col rounded-2xl border border-line bg-card p-5 shadow-card sm:p-6">
      <div>
        <h3 className="font-serif text-xl font-medium leading-tight text-ink">{title}</h3>
        <p className="mt-1.5 text-[0.84rem] leading-relaxed text-muted">{subtitle}</p>
      </div>
      <div className="mt-5 h-[240px] w-full" aria-hidden="true">
        {children}
      </div>
      <table className="sr-only">
        <caption>{title}</caption>
        <thead>
          <tr>
            <th scope="col">Category</th>
            <th scope="col">Value</th>
          </tr>
        </thead>
        <tbody>
          {table.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              <td>{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 border-t border-line pt-3 text-[0.72rem] leading-relaxed text-muted">{note}</p>
    </div>
  );
}

export default function KpiDashboard() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <ChartCard
        title="Cash flow hedging impact"
        subtitle="Contribution to OCI from the layered cash flow hedging strategy, Q1 2025 versus the prior-year period."
        note="Resume-reported figures: $43M in Q1 2025 versus $8M in the prior-year period."
        table={ociComparison.map((row) => ({ label: row.period, value: `$${row.contribution}M` }))}
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={ociComparison} margin={{ top: 24, right: 8, left: -18, bottom: 0 }}>
            <CartesianGrid stroke="#e4ded1" strokeDasharray="3 4" vertical={false} />
            <XAxis dataKey="period" tickLine={false} axisLine={{ stroke: "#c9bea9" }} tick={axisTick} />
            <YAxis
              domain={[0, 50]}
              ticks={[0, 10, 20, 30, 40, 50]}
              tickLine={false}
              axisLine={false}
              tick={axisTick}
              tickFormatter={(value: number) => `$${value}M`}
            />
            <Tooltip cursor={{ fill: "rgba(11, 29, 46, 0.04)" }} content={<ChartTooltip />} />
            <Bar dataKey="contribution" maxBarSize={76} shape={<RoundedBar />}>
              <LabelList
                dataKey="contribution"
                position="top"
                formatter={(value) => `$${Number(value)}M`}
                style={{ fill: "#0b1d2e", fontSize: 12, fontWeight: 600, fontFamily: "Inter Variable, sans-serif" }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard
        title="Forecast variance compression"
        subtitle="Width of the FX OI&E forecast-to-actual variance band before and after the forecasting redesign."
        note="Resume-reported figures: narrowed from a $5M band to $500K ($0.5M)."
        table={varianceReduction.map((row) => ({ label: row.stage, value: `$${row.band}M` }))}
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={varianceReduction}
            layout="vertical"
            margin={{ top: 8, right: 48, left: 8, bottom: 8 }}
          >
            <CartesianGrid stroke="#e4ded1" strokeDasharray="3 4" horizontal={false} />
            <XAxis
              type="number"
              domain={[0, 6]}
              ticks={[0, 1, 2, 3, 4, 5, 6]}
              tickLine={false}
              axisLine={{ stroke: "#c9bea9" }}
              tick={axisTick}
              tickFormatter={(value: number) => `$${value}M`}
            />
            <YAxis
              type="category"
              dataKey="stage"
              width={104}
              tickLine={false}
              axisLine={false}
              tick={{ ...axisTick, fontSize: 10 }}
            />
            <Tooltip cursor={{ fill: "rgba(11, 29, 46, 0.04)" }} content={<ChartTooltip />} />
            <Bar dataKey="band" maxBarSize={38} shape={<RoundedBar />}>
              <LabelList
                dataKey="band"
                position="right"
                formatter={(value) => {
                  const amount = Number(value);
                  return amount < 1 ? `$${amount * 1000}K` : `$${amount}M`;
                }}
                style={{ fill: "#0b1d2e", fontSize: 12, fontWeight: 600, fontFamily: "Inter Variable, sans-serif" }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard
        title="Automation time savings"
        subtitle="Estimated monthly hours returned by automated SAP, Tableau, Bloomberg, and Python workflows."
        note="Resume-reported figures: ~2 hours/day of operations work and ~72 hours each month-end close. Daily figure annualized at ~22 business days."
        table={automationSavings.map((row) => ({ label: row.area, value: `${row.hoursPerMonth} hrs/month` }))}
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={automationSavings} margin={{ top: 24, right: 8, left: -10, bottom: 0 }}>
            <CartesianGrid stroke="#e4ded1" strokeDasharray="3 4" vertical={false} />
            <XAxis dataKey="area" tickLine={false} axisLine={{ stroke: "#c9bea9" }} tick={{ ...axisTick, fontSize: 10 }} />
            <YAxis
              domain={[0, 90]}
              ticks={[0, 20, 40, 60, 80]}
              tickLine={false}
              axisLine={false}
              tick={axisTick}
              tickFormatter={(value: number) => `${value}h`}
            />
            <Tooltip cursor={{ fill: "rgba(11, 29, 46, 0.04)" }} content={<ChartTooltip />} />
            <Bar dataKey="hoursPerMonth" maxBarSize={76} shape={<RoundedBar />}>
              <LabelList
                dataKey="hoursPerMonth"
                position="top"
                formatter={(value) => `${Number(value)} hrs`}
                style={{ fill: "#0b1d2e", fontSize: 12, fontWeight: 600, fontFamily: "Inter Variable, sans-serif" }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
