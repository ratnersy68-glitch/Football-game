import { Check } from "lucide-react";
import { Suspense } from "react";
import { AuditForm, AuditFormFromUrl } from "@/components/forms/audit-form";
import { PolicyNote } from "@/components/ui/policy-note";
import { auditOffer, site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Get a Free Audit",
  description: "Request a free review of your website, Google Business Profile and local competitors, with clear suggestions for what to fix first.",
  path: "/free-audit",
});

const next = [
  { title: "You send this form", body: "Four fields, about a minute." },
  { title: "We review your online presence", body: "A person looks at it, with help from tools such as Google PageSpeed." },
  { title: "You get our recommendations", body: "By email, in plain language. What you do with them is up to you." },
];

export default function FreeAuditPage() {
  return (
    <div className="shell grid gap-x-16 gap-y-12 pt-10 pb-[clamp(4rem,7.5vw,7rem)] sm:pt-16 lg:grid-cols-[1.15fr_1fr]">
      <header className="lg:col-start-1">
        <h1 className="text-title">{auditOffer.title}</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{auditOffer.body}</p>
      </header>
      <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <Suspense fallback={<AuditForm />}><AuditFormFromUrl /></Suspense>
      </div>
      <div className="lg:col-start-1">
        <h2 className="text-2xl tracking-tight">What your audit covers</h2>
        <ul className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {auditOffer.includes.map((item) => (
            <li key={item.title} className="flex gap-3">
              <Check aria-hidden="true" strokeWidth={2.75} className="mt-1 size-4.5 shrink-0 text-accent" />
              <span><span className="font-medium">{item.title}</span><span className="block text-muted">{item.detail}</span></span>
            </li>
          ))}
        </ul>
        <h2 className="mt-12 text-2xl tracking-tight">What happens next</h2>
        <ol className="mt-5 border-t border-line-strong">
          {next.map((step, index) => (
            <li key={step.title} className="flex gap-5 border-b border-line py-4">
              <span aria-hidden="true" className="font-display text-2xl font-semibold">{index + 1}</span>
              <span><span className="font-medium">{step.title}</span><span className="block text-muted">{step.body}</span></span>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-muted">
          {site.policies.auditTurnaround ? null : "When to expect it: "}<PolicyNote policy="auditTurnaround" />
        </p>
      </div>
    </div>
  );
}
