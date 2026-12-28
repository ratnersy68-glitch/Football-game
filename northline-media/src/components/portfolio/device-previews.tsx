import Image from "next/image";
import type { Concept } from "@/config/concepts";
import { cn } from "@/lib/cn";

/** Screenshots of the real concept pages, taken by scripts/capture-concepts.mjs. */
export function DesktopPreview({ concept, className, sizes = "(min-width: 64rem) 900px, 100vw" }: { concept: Concept; className?: string; sizes?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-md border border-line-strong bg-raised", className)}>
      <div aria-hidden="true" className="flex h-7 items-center gap-1.5 border-b border-line-strong px-3">
        {[0, 1, 2].map((dot) => <span key={dot} className="size-2 rounded-full bg-line-strong" />)}
      </div>
      <Image src={`/concepts/${concept.slug}-desktop.webp`} alt={concept.alt} width={1440} height={900} sizes={sizes} className="w-full" />
    </div>
  );
}

export function PhonePreview({ concept, className }: { concept: Concept; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-[1.4rem] border-[5px] border-[#2c2c2e] bg-raised", className)}>
      <Image src={`/concepts/${concept.slug}-mobile.webp`} alt={`${concept.business} website on a phone.`} width={390} height={800} sizes="240px" className="w-full" />
    </div>
  );
}
