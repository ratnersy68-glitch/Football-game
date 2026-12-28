"use client";

import * as m from "framer-motion/m";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { DemoLabel } from "@/components/ui/section-intro";
import { cn } from "@/lib/cn";
import { DemoChart, type ChartSeries } from "./demo-chart";

type View = {
  id: string;
  label: string;
  value: string;
  unit: string;
  series: ChartSeries;
  listTitle: string;
  list: { name: string; value: string }[];
};

const weeks = Array.from({ length: 10 }, (_, index) => `Week ${index + 1}`);

/** Invented figures for a fictional business. Not client results. */
const views: View[] = [
  {
    id: "inquiries",
    label: "Customer inquiries",
    value: "18",
    unit: "calls and messages this week",
    series: {
      title: "Calls and messages, per week", kind: "bar", labels: weeks,
      values: [5, 4, 6, 7, 9, 8, 11, 13, 15, 18], max: 20, ticks: [0, 10, 20], format: (v) => String(v),
    },
    listTitle: "How they got in touch",
    list: [{ name: "Website form", value: "8" }, { name: "Phone, answered", value: "6" }, { name: "Phone, AI receptionist", value: "4" }],
  },
  {
    id: "search",
    label: "Google visibility",
    value: "1,240",
    unit: "times shown this week",
    series: {
      title: "Times shown in local search, per week", kind: "line", labels: weeks,
      values: [410, 430, 480, 520, 610, 690, 820, 940, 1110, 1240], max: 1500, ticks: [0, 500, 1000, 1500], format: (v) => v.toLocaleString("en-US"),
    },
    listTitle: "Searches that found you",
    list: [{ name: "landscaper near me", value: "386" }, { name: "patio installation", value: "214" }, { name: "lawn care service", value: "173" }],
  },
  {
    id: "website",
    label: "Website speed",
    value: "1.6 s",
    unit: "for the page to open",
    series: {
      title: "Time for the homepage to open", kind: "line", labels: weeks,
      values: [4.8, 4.7, 4.9, 3.4, 3.1, 2.4, 2.2, 1.9, 1.7, 1.6], max: 6, ticks: [0, 2, 4, 6], format: (v) => `${v} s`,
    },
    listTitle: "Slowest pages",
    list: [{ name: "Project gallery", value: "2.3 s" }, { name: "Patio design", value: "1.9 s" }, { name: "Home", value: "1.6 s" }],
  },
];

export function GrowthDashboard() {
  const [selected, setSelected] = useState(0);
  const [changed, setChanged] = useState(false);
  const select = (index: number) => {
    setSelected(index);
    setChanged(true);
  };
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const view = views[selected];

  const onKey = (event: KeyboardEvent) => {
    const count = views.length;
    const next = { ArrowRight: (selected + 1) % count, ArrowLeft: (selected + count - 1) % count, Home: 0, End: count - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  };

  return (
    <figure className="@container overflow-hidden rounded-md border border-line bg-panel">
      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line px-4 py-3 text-sm sm:px-6">
        <span><span className="font-medium">Harlow &amp; Pine Landscaping</span> <span className="text-muted">(fictional)</span></span>
        <DemoLabel>Illustrative data, not client results</DemoLabel>
      </figcaption>

      <div role="tablist" aria-label="Dashboard view" onKeyDown={onKey} className="grid grid-cols-3 border-b border-line">
        {views.map((item, index) => {
          const active = index === selected;
          return (
            <button
              key={item.id}
              ref={(element) => { tabs.current[index] = element; }}
              type="button"
              role="tab"
              id={`${id}-tab-${item.id}`}
              aria-selected={active}
              aria-controls={`${id}-panel`}
              tabIndex={active ? 0 : -1}
              onClick={() => select(index)}
              className={cn(
                "flex flex-col items-start justify-start relative border-line px-3 py-4 text-left -outline-offset-2 transition-colors not-first:border-l sm:px-6 sm:py-5",
                active ? "bg-raised" : "hover:bg-raised/60",
              )}
            >
              {active && <span className="absolute inset-x-0 top-0 h-0.5 bg-accent" />}
              <span className={cn("block text-[0.8125rem] leading-snug sm:text-sm", active ? "text-text" : "text-muted")}>{item.label}</span>
              <span className="mt-2 block text-xl font-medium tracking-tight sm:text-[1.75rem]">{item.value}</span>
              <span className="mt-1 hidden text-sm leading-snug text-muted sm:block">{item.unit}</span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${view.id}`}>
        <m.div key={view.id} initial={changed ? { opacity: 0.35 } : false} animate={{ opacity: 1 }} transition={{ duration: 0.25 }} className="grid gap-x-10 gap-y-8 p-4 sm:p-6 @2xl:grid-cols-[1.9fr_1fr]">
          <div className="h-60"><DemoChart series={view.series} /></div>
          <div>
            <p className="text-sm text-muted">{view.listTitle}</p>
            <ul className="mt-2">
              {view.list.map((item) => (
                <li key={item.name} className="flex justify-between gap-4 border-b border-line py-2.5 text-[0.9375rem] last:border-0 @2xl:py-3.5">
                  <span>{item.name}</span>
                  <span className="text-muted tabular-nums">{item.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </m.div>
      </div>
    </figure>
  );
}
