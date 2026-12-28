import { ButtonLink } from "@/components/ui/button";
import { auditCta, auditOffer } from "@/config/site";

/** Closing call to action. The blue shape is the corner of the logo, scaled up. */
export function AuditBanner({ title = "Ready for more calls?", href = auditCta.href }: { title?: string; href?: string }) {
  return (
    <section aria-labelledby="audit-banner" className="relative overflow-hidden border-t border-line bg-panel">
      <div aria-hidden="true" className="absolute top-0 right-0 h-28 w-28 bg-accent [clip-path:polygon(0_0,100%_0,100%_100%)] sm:h-full sm:w-[30%]" />
      <div className="shell relative py-16 sm:py-24">
        <h2 id="audit-banner" className="max-w-[17ch] pr-[12%] text-title sm:pr-0">{title}</h2>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
          {auditOffer.body}
        </p>
        <ButtonLink href={href} className="mt-9">{auditCta.label}</ButtonLink>
        <p className="mt-4 text-muted">{auditOffer.reassurance}</p>
      </div>
    </section>
  );
}
