import { Check } from "lucide-react";
import { Suspense } from "react";
import { AuditForm, AuditFormFromUrl } from "@/components/forms/audit-form";
import { PageHeader } from "@/components/ui/section-intro";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Get a Free Audit",
  description: "Request a free review of your website and local search presence, with clear suggestions for what to fix first.",
  path: "/free-audit",
});

const covered = [
  "How quickly your website loads on a phone",
  "How easy it is to call you or request a quote",
  "How you appear in local search and Maps",
  "Which fixes we would do first, and why",
];

export default function FreeAuditPage() {
  return (
    <>
      <PageHeader title="Get a free audit">Three short steps. We&apos;ll review what you share and reply with practical suggestions.</PageHeader>
      <div className="shell grid gap-12 pb-[clamp(4.5rem,9vw,8.5rem)] lg:grid-cols-[1.7fr_1fr] lg:gap-16">
        <Suspense fallback={<AuditForm />}><AuditFormFromUrl /></Suspense>
        <div>
          <h2 className="text-2xl tracking-tight">What we look at</h2>
          <ul className="mt-5 grid gap-4 text-lg leading-snug">
            {covered.map((item) => (
              <li key={item} className="flex gap-3"><Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />{item}</li>
            ))}
          </ul>
          <p className="mt-7 leading-relaxed text-muted">No website yet? That&apos;s fine. Tick the box in step two and we&apos;ll start from your goals.</p>
        </div>
      </div>
    </>
  );
}
