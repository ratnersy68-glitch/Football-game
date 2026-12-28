"use client";

import * as m from "framer-motion/m";
import { ArrowUpRight } from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { buttonClass, ButtonLink } from "@/components/ui/button";
import { DemoLabel } from "@/components/ui/section-intro";
import { conceptLabel, conceptPath, concepts } from "@/config/concepts";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { DesktopPreview, PhonePreview } from "./device-previews";

export function ConceptExplorer() {
  const [selected, setSelected] = useState(0);
  const [changed, setChanged] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const concept = concepts[selected];

  const select = (index: number) => {
    setSelected(index);
    setChanged(true);
    track({ name: "portfolio_interaction", concept: concepts[index].slug, action: "select" });
  };
  const onKeyDown = (event: KeyboardEvent) => {
    const count = concepts.length;
    const next = { ArrowRight: (selected + 1) % count, ArrowLeft: (selected + count - 1) % count, Home: 0, End: count - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Example websites" onKeyDown={onKeyDown} className="grid grid-cols-2 border-b border-line sm:grid-cols-4">
        {concepts.map((item, index) => {
          const active = index === selected;
          return (
            <button
              key={item.slug}
              ref={(element) => { tabs.current[index] = element; }}
              type="button"
              role="tab"
              id={`${id}-${item.slug}`}
              aria-selected={active}
              aria-controls={`${id}-panel`}
              tabIndex={active ? 0 : -1}
              onClick={() => select(index)}
              className={cn("relative min-h-13 px-1 py-3 text-left text-lg -outline-offset-2 transition-colors sm:px-4", active ? "text-text" : "text-muted hover:text-text")}
            >
              {item.trade}
              {active && <span className="absolute inset-x-0 -bottom-px h-0.5 bg-accent" />}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-${concept.slug}`} className="pt-8">
        <m.div key={concept.slug} initial={changed ? { opacity: 0, y: 10 } : false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: "easeOut" }} className="grid gap-x-12 gap-y-8 lg:grid-cols-[2.4fr_1fr] lg:items-center">
          <div className="relative pr-[9%] pb-[7%]">
            <DesktopPreview concept={concept} />
            <PhonePreview concept={concept} className="absolute right-0 bottom-0 w-[24%] min-w-24 shadow-2xl" />
          </div>
          <div>
            <h3 className="text-2xl font-medium">{concept.business}</h3>
            <p className="mt-3 text-lg leading-relaxed text-muted">{concept.idea}</p>
            <p className="mt-4 text-lg leading-relaxed">{concept.tryThis}</p>
            <a
              href={conceptPath(concept.slug)}
              onClick={() => track({ name: "portfolio_interaction", concept: concept.slug, action: "open" })}
              className={buttonClass({}, "mt-7")}
            >
              Open the {concept.trade.toLowerCase()} site <ArrowUpRight aria-hidden="true" className="size-4.5" />
            </a>
          </div>
        </m.div>
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <DemoLabel>{conceptLabel}</DemoLabel>
        <ButtonLink href="/examples" variant="secondary" size="md">Compare all four</ButtonLink>
      </div>
    </div>
  );
}
