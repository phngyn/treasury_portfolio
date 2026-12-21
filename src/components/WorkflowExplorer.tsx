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
      className="not-prose my-10 overflow-hidden rounded-xl border border-line bg-card"
      data-workflow-explorer
    >
      <div className="flex flex-col gap-2 border-b border-line bg-tint px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-[0.78rem] font-semibold text-accent">Interactive workflow</p>
          <h3 className="mt-1 text-[1.1rem] font-semibold leading-tight text-ink">
            End-to-end FX lifecycle
          </h3>
        </div>
        <p className="text-[0.78rem] text-muted tabular-nums">
          Select a stage to explore · {String(activeIndex + 1).padStart(2, "0")} / {String(fxWorkflowStages.length).padStart(2, "0")}
        </p>
      </div>

      {/* Stage rail */}
      <div className="border-b border-line px-4 py-5 sm:px-6">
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
                    "group flex h-full w-full flex-col gap-1.5 rounded-lg border px-3 py-2.5 text-left transition-colors duration-150",
                    isActive
                      ? "border-ink bg-ink text-white"
                      : isPast
                        ? "border-accent-line bg-accent-soft text-ink hover:border-accent"
                        : "border-line bg-paper text-ink hover:border-line-strong hover:bg-card",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "text-[0.72rem] font-semibold tabular-nums",
                      isActive
                        ? "text-white/70"
                        : isPast
                          ? "text-accent-ink"
                          : "text-muted group-hover:text-ink",
                    ].join(" ")}
                  >
                    {String(item.step).padStart(2, "0")}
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
        className="grid gap-6 px-5 py-6 sm:px-6 lg:grid-cols-[1.35fr_1fr] lg:gap-10"
      >
        <div>
          <p className="text-[0.78rem] font-semibold text-muted tabular-nums">
            Stage {String(stage.step).padStart(2, "0")}
          </p>
          <h4 className="mt-2 text-[1.35rem] font-semibold leading-tight tracking-[-0.015em] text-ink">{stage.label}</h4>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-muted">{stage.description}</p>

          <div className="mt-5 rounded-lg bg-tint px-4 py-3">
            <p className="text-[0.83rem] leading-relaxed text-ink-muted">
              <span className="font-semibold text-ink">Control point: </span>
              {stage.control}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {stage.systems.map((system) => (
              <span key={system} className="tag">
                {system}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <div className="border-t border-line-strong pt-3">
            <p className="text-[0.78rem] font-semibold text-muted">Inputs</p>
            <ul className="mt-2 space-y-1.5">
              {stage.inputs.map((input) => (
                <li key={input} className="flex gap-2 text-[0.84rem] leading-snug text-ink-muted">
                  <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {input}
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t border-line-strong pt-3">
            <p className="text-[0.78rem] font-semibold text-accent-ink">Outputs</p>
            <ul className="mt-2 space-y-1.5">
              {stage.outputs.map((output) => (
                <li key={output} className="flex gap-2 text-[0.84rem] leading-snug text-ink">
                  <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {output}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-3 border-t border-line bg-paper px-5 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={() => setActiveIndex((current) => Math.max(0, current - 1))}
          disabled={isFirst}
          className="btn btn-secondary !px-3.5 !py-2 text-[0.8rem] disabled:cursor-not-allowed disabled:opacity-40"
        >
          ← Previous stage
        </button>
        <div className="hidden flex-1 items-center gap-1 sm:flex" aria-hidden="true">
          {fxWorkflowStages.map((item, index) => (
            <span
              key={item.id}
              className={[
                "h-1 flex-1 rounded-full transition-colors",
                index === activeIndex ? "bg-ink" : index < activeIndex ? "bg-accent/50" : "bg-line",
              ].join(" ")}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setActiveIndex((current) => Math.min(fxWorkflowStages.length - 1, current + 1))}
          disabled={isLast}
          className="btn btn-primary !px-3.5 !py-2 text-[0.8rem] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next stage →
        </button>
      </div>
    </section>
  );
}
