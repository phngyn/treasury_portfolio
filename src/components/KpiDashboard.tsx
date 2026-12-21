import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { attributionFlow, automationSavings, fxVolatilityIllustration } from "../data/kpis";

const CHART = {
  primary: "#0b6b4f",
  secondary: "#8ab3a3",
  comparison: "#94a3b8",
  grid: "#e3e8ee",
  axis: "#c4ced8",
  tick: "#5f6e7d",
  ink: "#0f1c2e",
};

interface BarShapeProps {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  payload?: { fill?: string };
}

function RoundedBar({ x = 0, y = 0, width = 0, height = 0, payload }: BarShapeProps) {
  const fill = payload?.fill ?? CHART.primary;
  const rx = Math.min(4, Math.abs(width) / 2, Math.abs(height) / 2);
  return <rect x={x} y={y} width={width} height={height} rx={rx} fill={fill} />;
}

interface TooltipEntry {
  name?: string;
  value?: number | string;
  color?: string;
  payload?: {
    period?: string;
    area?: string;
    note?: string;
    hoursPerQuarter?: number;
  };
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: TooltipEntry[];
}

function ChartTooltip({ active, payload }: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const data = payload[0].payload;
  const label = data?.period ?? data?.area ?? "";

  return (
    <div className="rounded-lg border border-line bg-card px-3 py-2 text-xs">
      <p className="font-semibold text-ink">{label}</p>
      {payload.map((item) => {
        const value = data?.hoursPerQuarter !== undefined ? `${item.value} hrs` : String(item.value);
        return (
          <p key={item.name} className="mt-0.5 text-[0.72rem] text-ink-muted tabular-nums">
            <span style={{ color: item.color }}>{item.name}: </span>
            {value}
          </p>
        );
      })}
      {data?.note && <p className="mt-1 max-w-[190px] text-[0.68rem] leading-snug text-muted">{data.note}</p>}
    </div>
  );
}

const axisTick = { fill: CHART.tick, fontSize: 11, fontFamily: "Inter Variable, sans-serif" };

function PanelCard({
  title,
  subtitle,
  note,
  children,
}: {
  title: string;
  subtitle: string;
  note: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col rounded-xl border border-line bg-card p-5 sm:p-6">
      <div>
        <h3 className="text-[1.05rem] font-semibold leading-snug text-ink">{title}</h3>
        <p className="mt-1.5 text-[0.84rem] leading-relaxed text-muted">{subtitle}</p>
      </div>
      <div className="mt-5 flex-1">{children}</div>
      <p className="mt-4 border-t border-line pt-3 text-[0.75rem] leading-relaxed text-muted">{note}</p>
    </div>
  );
}

function ChartCard({
  title,
  subtitle,
  note,
  children,
  table,
  legend,
}: {
  title: string;
  subtitle: string;
  note: string;
  children: React.ReactNode;
  table: { label: string; value: string }[];
  legend?: { label: string; color: string }[];
}) {
  return (
    <PanelCard title={title} subtitle={subtitle} note={note}>
      <div className="h-[240px] w-full" aria-hidden="true">
        {children}
      </div>
      {legend && (
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5" aria-hidden="true">
          {legend.map((item) => (
            <li key={item.label} className="flex items-center gap-1.5 text-[0.75rem] text-muted">
              <span className="h-2 w-2 rounded-full" style={{ background: item.color }} />
              {item.label}
            </li>
          ))}
        </ul>
      )}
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
    </PanelCard>
  );
}

export default function KpiDashboard() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <ChartCard
        title="Smoother FX P&L"
        subtitle="An illustrative view of how a layered hedging program is designed to reduce FX-driven variability and support more predictable year-over-year results."
        note="Illustrative only — not employer data. Indexed to show the intended shape of volatility reduction, not actual results."
        legend={[
          { label: "Unhedged FX volatility", color: CHART.comparison },
          { label: "Hedged result", color: CHART.primary },
        ]}
        table={fxVolatilityIllustration.map((row) => ({
          label: row.period,
          value: `Unhedged ${row.unhedged} / Hedged ${row.hedged}`,
        }))}
      >
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={fxVolatilityIllustration} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
            <CartesianGrid stroke={CHART.grid} strokeDasharray="3 4" vertical={false} />
            <XAxis dataKey="period" tickLine={false} axisLine={{ stroke: CHART.axis }} tick={axisTick} />
            <YAxis
              domain={[0, 16]}
              ticks={[0, 4, 8, 12, 16]}
              tickLine={false}
              axisLine={false}
              tick={axisTick}
              label={{
                value: "Indexed volatility",
                angle: -90,
                position: "insideLeft",
                offset: 24,
                style: { fill: CHART.tick, fontSize: 10, fontFamily: "Inter Variable, sans-serif" },
              }}
            />
            <Tooltip cursor={{ stroke: CHART.axis, strokeDasharray: "3 3" }} content={<ChartTooltip />} />
            <Line
              type="monotone"
              dataKey="unhedged"
              name="Unhedged FX volatility"
              stroke={CHART.comparison}
              strokeWidth={2}
              strokeDasharray="5 4"
              dot={{ r: 3, fill: CHART.comparison, strokeWidth: 0 }}
            />
            <Line
              type="monotone"
              dataKey="hedged"
              name="Hedged result"
              stroke={CHART.primary}
              strokeWidth={2.5}
              dot={{ r: 3.5, fill: CHART.primary, strokeWidth: 0 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      <PanelCard
        title="From variance to strategy"
        subtitle="FX OI&E forecasting and attribution feed directly into the balance sheet hedging strategy."
        note="Generalized workflow based on resume scope; no employer data or reporting is shown."
      >
        <ol className="space-y-3">
          {attributionFlow.map((item) => (
            <li key={item.step} className="flex gap-3 border-b border-line pb-3 last:border-b-0 last:pb-0">
              <span className="shrink-0 pt-0.5 text-[0.78rem] font-semibold text-accent tabular-nums">{item.step}</span>
              <div>
                <p className="text-[0.86rem] font-semibold leading-snug text-ink">{item.title}</p>
                <p className="mt-0.5 text-[0.78rem] leading-snug text-muted">{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </PanelCard>

      <ChartCard
        title="Automation time savings"
        subtitle="Estimated quarterly hours returned by automated SAP, Tableau, Bloomberg, and Python workflows — about 166 hours per quarter in total."
        note="Resume-reported figures: ~2 hours/day of operations work (~65 business days per quarter) and ~4 hours/day over 3 days each month-end close (~3 closes per quarter)."
        table={automationSavings.map((row) => ({ label: row.area, value: `${row.hoursPerQuarter} hrs/quarter` }))}
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={automationSavings} margin={{ top: 24, right: 8, left: -10, bottom: 0 }}>
            <CartesianGrid stroke={CHART.grid} strokeDasharray="3 4" vertical={false} />
            <XAxis
              dataKey="area"
              interval={0}
              tickLine={false}
              axisLine={{ stroke: CHART.axis }}
              tick={{ ...axisTick, fontSize: 10 }}
            />
            <YAxis
              domain={[0, 160]}
              ticks={[0, 40, 80, 120, 160]}
              tickLine={false}
              axisLine={false}
              tick={axisTick}
              tickFormatter={(value: number) => `${value}h`}
            />
            <Tooltip cursor={{ fill: "rgba(15, 28, 46, 0.04)" }} content={<ChartTooltip />} />
            <Bar dataKey="hoursPerQuarter" name="Hours saved" maxBarSize={76} shape={<RoundedBar />}>
              <LabelList
                dataKey="hoursPerQuarter"
                position="top"
                formatter={(value) => `${Number(value)} hrs`}
                style={{ fill: CHART.ink, fontSize: 12, fontWeight: 600, fontFamily: "Inter Variable, sans-serif" }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
