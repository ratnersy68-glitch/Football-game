import { ButtonLink } from "@/components/ui/button";
import { auditCta } from "@/config/site";

/** Closing call to action. The blue shape is the corner of the logo, scaled up. */
export function AuditBanner({ title = "Find out what's holding your website back", href = auditCta.href }: { title?: string; href?: string }) {
  return (
    <section aria-labelledby="audit-banner" className="relative overflow-hidden border-t border-line bg-panel">
      <div aria-hidden="true" className="absolute top-0 right-0 h-full w-1/4 bg-accent [clip-path:polygon(0_0,100%_0,100%_100%)] sm:w-[30%]" />
      <div className="shell relative py-20 sm:py-28">
        <h2 id="audit-banner" className="max-w-[17ch] pr-[12%] text-title sm:pr-0">{title}</h2>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
          Tell us about your business and we&apos;ll review your website and local search presence. It&apos;s free, and there&apos;s no obligation.
        </p>
        <ButtonLink href={href} className="mt-9">{auditCta.label}</ButtonLink>
      </div>
    </section>
  );
}
