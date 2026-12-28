"use client";

import { useState, type KeyboardEvent, type PointerEvent } from "react";
import { cn } from "@/lib/cn";

export type ChartSeries = {
  title: string;
  kind: "line" | "bar";
  labels: string[];
  values: number[];
  max: number;
  ticks: number[];
  format: (value: number) => string;
};

/** Single-series chart. Pointer or arrow keys read individual values. */
export function DemoChart({ series }: { series: ChartSeries }) {
  const { values, labels, max, ticks, kind, format, title } = series;
  const last = values.length - 1;
  const [active, setActive] = useState<number | null>(null);
  const bar = kind === "bar";
  // Bars sit in the middle of equal slots. Line points span the full width.
  const x = (index: number) => (bar ? ((index + 0.5) / values.length) * 100 : (index / last) * 100);
  const y = (value: number) => 100 - (value / max) * 100;
  const points = values.map((value, index) => `${x(index)},${y(value)}`);
  const shown = active ?? last;

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
    setActive(bar ? Math.min(last, Math.floor(ratio * values.length)) : Math.round(ratio * last));
  };
  const onKey = (event: KeyboardEvent) => {
    const next = { ArrowLeft: Math.max(0, shown - 1), ArrowRight: Math.min(last, shown + 1), Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
  };

  return (
    <div className="relative flex h-full flex-col">
      <p className="text-sm text-muted">{title}</p>
      <div className="relative mt-8 mr-2 ml-9 min-h-40 flex-1">
        {ticks.map((tick) => (
          <div key={tick} aria-hidden="true" className="absolute inset-x-0 border-t border-line" style={{ top: `${y(tick)}%` }}>
            <span className="absolute right-full mr-2 -translate-y-1/2 text-xs text-muted tabular-nums">{format(tick)}</span>
          </div>
        ))}
        <div
          role="slider"
          tabIndex={0}
          aria-label={`${title}. Use arrow keys to read values.`}
          aria-valuemin={0}
          aria-valuemax={last}
          aria-valuenow={shown}
          aria-valuetext={`${labels[shown]}: ${format(values[shown])}`}
          onPointerMove={onMove}
          onPointerDown={onMove}
          onPointerLeave={() => setActive(null)}
          onBlur={() => setActive(null)}
          onKeyDown={onKey}
          className="absolute inset-0 touch-pan-y"
        >
          {bar ? (
            values.map((value, index) => (
              <div
                key={labels[index]}
                className={cn("absolute bottom-0 -translate-x-1/2 rounded-t-[4px] bg-accent transition-opacity", active !== null && active !== index && "opacity-45")}
                style={{ left: `${x(index)}%`, height: `${(value / max) * 100}%`, width: `${55 / values.length}%` }}
              />
            ))
          ) : (
            <>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
                <polygon points={`0,100 ${points.join(" ")} 100,100`} className="fill-accent/10" />
                <polyline points={points.join(" ")} fill="none" className="stroke-accent" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </svg>
              {active !== null && <div className="absolute inset-y-0 w-px bg-line-strong" style={{ left: `${x(shown)}%` }} />}
              <div className="absolute size-2.5 -translate-1/2 rounded-full bg-accent ring-2 ring-panel" style={{ left: `${x(shown)}%`, top: `${y(values[shown])}%` }} />
            </>
          )}
          <div
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-[calc(100%+0.6rem)] rounded-sm border border-line-strong bg-raised px-2 py-1 text-xs whitespace-nowrap"
            style={{ left: `clamp(2.5rem, ${x(shown)}%, calc(100% - 2.5rem))`, top: `${y(values[shown])}%` }}
          >
            <span className="font-medium tabular-nums">{format(values[shown])}</span> <span className="text-muted">{labels[shown]}</span>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="mt-2 mr-2 ml-9 flex justify-between text-xs text-muted">
        <span>{labels[0]}</span>
        <span>{labels[last]}</span>
      </div>
      <div className="sr-only"><table>
        <caption>{title} (illustrative data)</caption>
        <tbody>
          {labels.map((label, index) => (
            <tr key={label}><th scope="row">{label}</th><td>{format(values[index])}</td></tr>
          ))}
        </tbody>
      </table></div>
    </div>
  );
}
