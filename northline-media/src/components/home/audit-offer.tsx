import { Check } from "lucide-react";
import { SeoAudit } from "@/components/demos/seo-audit";
import { ButtonLink } from "@/components/ui/button";
import { auditCta, auditOffer, site } from "@/config/site";

/** The main offer: what the audit covers beside a sample of the result. */
export function AuditOffer() {
  return (
    <section aria-labelledby="audit" className="border-y border-line bg-raised">
      <div className="shell section grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.15fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="audit" className="text-title lg:text-[2.75rem]">{auditOffer.title}</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{auditOffer.body}</p>
          <ul className="mt-8 grid gap-4">
            {auditOffer.includes.map((item) => (
              <li key={item.title} className="flex gap-3.5">
                <Check aria-hidden="true" strokeWidth={2.75} className="mt-1 size-4.5 shrink-0 text-accent" />
                <span><span className="font-medium">{item.title}</span><span className="block text-muted">{item.detail}</span></span>
              </li>
            ))}
          </ul>
          <ButtonLink href={auditCta.href} className="mt-9">{auditCta.label}</ButtonLink>
          <p className="mt-4 text-muted">{auditOffer.reassurance}</p>
        </div>
        {site.features.auditTool && <SeoAudit />}
      </div>
    </section>
  );
}
