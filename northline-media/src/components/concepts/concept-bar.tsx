import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { conceptLabel } from "@/config/concepts";
import { auditCta } from "@/config/site";

/** Sits above every concept site so nobody mistakes it for a real business. */
export function ConceptBar() {
  return (
    <aside aria-label="About this concept" className="bg-ink font-sans text-text">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2 text-[0.9375rem] sm:px-6">
        <Link href="/examples" className="inline-flex min-h-11 items-center gap-2 rounded-sm underline-offset-4 hover:underline"><ArrowLeft aria-hidden="true" className="size-4" /> All examples</Link>
        <p className="order-3 w-full pb-1.5 leading-snug text-muted md:order-none md:w-auto md:pb-0">{conceptLabel}</p>
        <Link href={`${auditCta.href}?service=website-development`} className="inline-flex min-h-11 items-center rounded-sm bg-accent px-4 font-medium text-ink hover:bg-accent-hover">{auditCta.label}</Link>
      </div>
    </aside>
  );
}
