import { useState } from "react";
import { fxWorkflowStages } from "../data/fxWorkflow";

export default function WorkflowExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stage = fxWorkflowStages[activeIndex];
  const isFirst = activeIndex === 0;
  const isLast = activeIndex === fxWorkflowStages.length - 1;

  return (
    <section
      aria-label="FX lifecycle interactive workflow"
      className="not-prose my-10 overflow-hidden rounded-2xl border border-line bg-card shadow-card"
      data-workflow-explorer
    >
      <div className="flex flex-col gap-2 border-b border-line bg-paper-deep/60 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div>
          <p className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-brass">
            Interactive workflow
          </p>
          <h3 className="mt-1 font-serif text-xl font-medium leading-tight text-ink">
            End-to-end FX lifecycle
          </h3>
        </div>
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-muted">
          Select a stage to explore · {String(activeIndex + 1).padStart(2, "0")} / {String(fxWorkflowStages.length).padStart(2, "0")}
        </p>
      </div>

      {/* Stage rail */}
      <div className="border-b border-line px-4 py-5 sm:px-7">
        <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8" role="tablist" aria-label="FX lifecycle stages">
          {fxWorkflowStages.map((item, index) => {
            const isActive = index === activeIndex;
            const isPast = index < activeIndex;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  role="tab"
                  id={`fx-tab-${item.id}`}
                  aria-selected={isActive}
                  aria-controls={`fx-panel-${item.id}`}
                  onClick={() => setActiveIndex(index)}
                  className={[
                    "group flex h-full w-full flex-col gap-2 rounded-xl border px-3 py-3 text-left transition-all duration-200",
                    isActive
                      ? "border-ink bg-ink text-paper shadow-sm"
                      : isPast
                        ? "border-teal/30 bg-teal-soft/60 text-ink hover:border-teal/60"
                        : "border-line bg-paper/70 text-ink hover:border-line-strong hover:bg-paper",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "flex h-6 w-6 items-center justify-center rounded-full font-mono text-[0.65rem] font-semibold",
                      isActive
                        ? "bg-brass-soft text-ink"
                        : isPast
                          ? "bg-teal text-white"
                          : "border border-line-strong text-muted group-hover:border-ink-muted group-hover:text-ink",
                    ].join(" ")}
                  >
                    {item.step}
                  </span>
                  <span className="text-[0.8rem] font-semibold leading-tight">{item.shortLabel}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Detail panel */}
      <div
        role="tabpanel"
        id={`fx-panel-${stage.id}`}
        aria-labelledby={`fx-tab-${stage.id}`}
        className="grid gap-7 px-5 py-7 sm:px-7 lg:grid-cols-[1.35fr_1fr] lg:gap-10"
      >
        <div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-brass">
              Stage {String(stage.step).padStart(2, "0")}
            </span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </div>
          <h4 className="mt-3 font-serif text-[1.75rem] font-medium leading-tight text-ink">{stage.label}</h4>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-muted">{stage.description}</p>

          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-line bg-paper/70 px-4 py-3">
            <span className="mt-0.5 inline-block h-2 w-2 shrink-0 rounded-full bg-teal" aria-hidden="true" />
            <p className="text-[0.83rem] leading-relaxed text-ink-muted">
              <span className="font-semibold text-ink">Control point: </span>
              {stage.control}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {stage.systems.map((system) => (
              <span
                key={system}
                className="inline-flex items-center rounded-full border border-line bg-card px-2.5 py-1 font-mono text-[0.68rem] font-medium text-ink-muted"
              >
                {system}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
          <div className="rounded-xl border border-line bg-paper/60 p-4">
            <p className="font-mono text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-muted">Inputs</p>
            <ul className="mt-2.5 space-y-1.5">
              {stage.inputs.map((input) => (
                <li key={input} className="flex gap-2 text-[0.84rem] leading-snug text-ink-muted">
                  <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-brass" aria-hidden="true" />
                  {input}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-teal/20 bg-teal-soft/50 p-4">
            <p className="font-mono text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-teal">Outputs</p>
            <ul className="mt-2.5 space-y-1.5">
              {stage.outputs.map((output) => (
                <li key={output} className="flex gap-2 text-[0.84rem] leading-snug text-ink">
                  <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                  {output}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-3 border-t border-line bg-paper-deep/40 px-5 py-4 sm:px-7">
        <button
          type="button"
          onClick={() => setActiveIndex((current) => Math.max(0, current - 1))}
          disabled={isFirst}
          className="btn btn-ghost !px-4 !py-2 text-[0.8rem] disabled:cursor-not-allowed disabled:opacity-40"
        >
          ← Previous stage
        </button>
        <div className="hidden flex-1 items-center gap-1.5 sm:flex" aria-hidden="true">
          {fxWorkflowStages.map((item, index) => (
            <span
              key={item.id}
              className={[
                "h-1 flex-1 rounded-full transition-colors",
                index === activeIndex ? "bg-ink" : index < activeIndex ? "bg-teal/50" : "bg-line",
              ].join(" ")}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setActiveIndex((current) => Math.min(fxWorkflowStages.length - 1, current + 1))}
          disabled={isLast}
          className="btn btn-primary !px-4 !py-2 text-[0.8rem] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next stage →
        </button>
      </div>
    </section>
  );
}
