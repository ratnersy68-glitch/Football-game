import { ReceptionistDemo } from "@/components/demos/receptionist-demo";
import { SeoAudit } from "@/components/demos/seo-audit";
import { WebsiteTransformation } from "@/components/demos/website-transformation";
import { GrowthDashboard } from "@/components/home/growth-dashboard";
import { Process } from "@/components/home/process";
import { AuditBanner } from "@/components/layout/audit-banner";
import { PriceList } from "@/components/services/pricing";
import { ServiceCard } from "@/components/services/service-card";
import { ButtonLink } from "@/components/ui/button";
import { SectionIntro } from "@/components/ui/section-intro";
import { services } from "@/config/services";
import { auditCta, site, trades } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: `${site.name} | Websites, Local SEO and AI Receptionists`,
  absoluteTitle: true,
  description: site.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <section className="shell pt-12 pb-16 sm:pt-20 lg:pb-24">
        <h1 className="text-hero">Your Business.<br />Built to Grow.</h1>
        <div className="mt-8 grid gap-12 lg:mt-14 lg:grid-cols-[1fr_2.1fr] lg:gap-16">
          <div>
            <p className="max-w-md text-lg leading-relaxed text-muted sm:text-xl">
              Modern websites, smarter automation and better search visibility. Everything your business needs to compete online.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 lg:grid lg:w-fit">
              <ButtonLink href={auditCta.href}>{auditCta.label}</ButtonLink>
              <ButtonLink href="/services" variant="secondary">Explore Our Services</ButtonLink>
            </div>
          </div>
          <GrowthDashboard />
        </div>
      </section>

      <section aria-label="Who we work with" className="border-y border-line">
        <div className="shell flex flex-col gap-x-10 gap-y-4 py-7 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-muted">Made for local service businesses</p>
          <ul className="flex flex-wrap gap-x-7 gap-y-2 text-lg">
            {trades.map((trade) => <li key={trade}>{trade}</li>)}
          </ul>
        </div>
      </section>

      <section aria-labelledby="services" className="shell section">
        <SectionIntro id="services" title="Three services that work together">
          Start with the one you need most. Each stands on its own, and they get stronger when combined.
        </SectionIntro>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {services.map((service) => <ServiceCard key={service.id} service={service} />)}
        </div>
      </section>

      <section aria-labelledby="transformation" className="shell pb-[clamp(4.5rem,9vw,8.5rem)]">
        <SectionIntro id="transformation" title="Same business, better first impression">
          Drag the handle to see a dated website become one that customers can trust and use.
        </SectionIntro>
        <div className="mt-10"><WebsiteTransformation /></div>
      </section>

      <section aria-labelledby="audit" className="border-y border-line">
        <div className="shell section grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <SectionIntro id="audit" title="See what an audit covers" className="lg:sticky lg:top-32 lg:self-start">
            Enter your website address to see how a report is laid out, from page speed to the fixes worth doing first.
          </SectionIntro>
          <SeoAudit />
        </div>
      </section>

      <section aria-labelledby="receptionist" className="shell section">
        <SectionIntro id="receptionist" title="A receptionist for when you're on the job">
          Ask a question, report a leak or request an appointment, and watch the details arrive on the owner&apos;s side.
        </SectionIntro>
        <div className="mt-10"><ReceptionistDemo /></div>
      </section>

      <section aria-labelledby="process" className="border-t border-line">
        <div className="shell section">
          <SectionIntro id="process" title="How it works" className="lg:-mb-20" />
          <div className="mt-12 lg:mt-0"><Process /></div>
        </div>
      </section>

      <section aria-labelledby="pricing" className="border-t border-line">
        <div className="shell section grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div>
            <SectionIntro id="pricing" title="Clear starting prices">
              Your final price depends on the scope of the project and how much you use. You&apos;ll have it in writing before any work begins.
            </SectionIntro>
            <ButtonLink href="/pricing" variant="secondary" className="mt-8">Compare pricing</ButtonLink>
          </div>
          <PriceList />
        </div>
      </section>

      <AuditBanner />
    </>
  );
}
