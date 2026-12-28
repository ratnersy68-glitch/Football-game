"use client";

import { ChevronsLeftRight } from "lucide-react";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { DemoLabel } from "@/components/ui/section-intro";
import { cn } from "@/lib/cn";
import { ModernSite, OutdatedSite } from "./landscaping-mockups";

// Created once, so React skips redrawing the artwork while the handle moves.
const before = <OutdatedSite />;
const after = <ModernSite />;

const improvements = [
  { title: "Clearer contact information", detail: "The number moves from small print to the top of the page." },
  { title: "Better mobile experience", detail: "The page fits a phone, with no pinching or sideways scrolling." },
  { title: "More professional appearance", detail: "It looks like a company you'd trust with your home." },
  { title: "Easier customer navigation", detail: "Four clear choices replace fifteen scattered links." },
  { title: "Stronger calls to action", detail: "One obvious button asks for the quote." },
];

export function WebsiteTransformation() {
  const [position, setPosition] = useState(50);
  const frame = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const moveTo = (clientX: number) => {
    const box = frame.current?.getBoundingClientRect();
    if (box) setPosition(Math.min(100, Math.max(0, ((clientX - box.left) / box.width) * 100)));
  };
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    dragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    // A touch may turn out to be a scroll, so only a mouse jumps straight to the point.
    if (event.pointerType === "mouse") moveTo(event.clientX);
  };
  const stop = () => { dragging.current = false; };
  const onKeyDown = (event: KeyboardEvent) => {
    const step = event.shiftKey ? 10 : 4;
    const next = {
      ArrowLeft: position - step, ArrowDown: position - step, ArrowRight: position + step, ArrowUp: position + step,
      PageDown: position - 20, PageUp: position + 20, Home: 0, End: 100,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setPosition(Math.min(100, Math.max(0, next)));
  };

  return (
    <figure>
      <div
        ref={frame}
        onPointerDown={onPointerDown}
        onPointerMove={(event) => dragging.current && moveTo(event.clientX)}
        onPointerUp={stop}
        onPointerCancel={stop}
        className="relative aspect-[4/5] cursor-ew-resize touch-pan-y overflow-hidden rounded-md border border-line select-none sm:aspect-[16/10] lg:aspect-[16/9]"
      >
        <div aria-hidden="true" className="absolute inset-0">{after}</div>
        <div aria-hidden="true" className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>{before}</div>

        <Label side="left" hidden={position < 14}>Before</Label>
        <Label side="right" hidden={position > 86}>After</Label>

        <div className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-accent" style={{ left: `${position}%` }}>
          <div
            role="slider"
            tabIndex={0}
            aria-label="Compare the old and new website"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(position)}
            aria-valuetext={`${Math.round(position)}% old website, ${100 - Math.round(position)}% new website`}
            onKeyDown={onKeyDown}
            className="absolute top-1/2 left-1/2 grid size-14 -translate-1/2 place-items-center rounded-full border-4 border-ink bg-accent text-ink outline-offset-4 focus-visible:outline-ink focus-visible:ring-4 focus-visible:ring-white"
          >
            <ChevronsLeftRight aria-hidden="true" className="size-6" />
          </div>
        </div>
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <span className="flex gap-2">
          <button type="button" onClick={() => setPosition(100)} className="min-h-11 rounded-sm border border-line-strong px-4 text-[0.9375rem] transition-colors hover:bg-panel">Show before</button>
          <button type="button" onClick={() => setPosition(0)} className="min-h-11 rounded-sm border border-line-strong px-4 text-[0.9375rem] transition-colors hover:bg-panel">Show after</button>
        </span>
        <DemoLabel>Fictional business, not client work</DemoLabel>
      </figcaption>
      <p className="sr-only">
        Before: a cluttered page with a beige background, underlined links, a visitor counter and the phone number in small print.
        After: a clean page with a large headline, an illustration of a striped lawn, a clear quote button and the main services.
      </p>
      <ul className="mt-9 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
        {improvements.map((item) => (
          <li key={item.title} className="border-t border-line-strong pt-4">
            <p className="font-medium">{item.title}</p>
            <p className="mt-1.5 leading-relaxed text-muted">{item.detail}</p>
          </li>
        ))}
      </ul>
    </figure>
  );
}

function Label({ side, hidden, children }: { side: "left" | "right"; hidden: boolean; children: string }) {
  return (
    <span aria-hidden="true" className={cn("pointer-events-none absolute bottom-4 rounded-sm bg-ink px-3 py-1.5 font-medium transition-opacity", side === "left" ? "left-4" : "right-4", hidden && "opacity-0")}>
      {children}
    </span>
  );
}
