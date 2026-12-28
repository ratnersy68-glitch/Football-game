import { ReceptionistDemo } from "@/components/demos/receptionist-demo";
import { WebsiteTransformation } from "@/components/demos/website-transformation";
import { AuditOffer } from "@/components/home/audit-offer";
import { GrowthDashboard } from "@/components/home/growth-dashboard";
import { Process } from "@/components/home/process";
import { AuditBanner } from "@/components/layout/audit-banner";
import { ConceptExplorer } from "@/components/portfolio/concept-explorer";
import { FaqJsonLd } from "@/components/seo/faq-json-ld";
import { PriceList } from "@/components/services/pricing";
import { ServiceShowcase } from "@/components/services/service-showcase";
import { ButtonLink } from "@/components/ui/button";
import { FaqList } from "@/components/ui/faq-list";
import { SectionIntro } from "@/components/ui/section-intro";
import { faqs } from "@/config/faq";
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
      <section className="shell grid items-center gap-x-14 gap-y-12 pt-10 pb-14 sm:pt-14 lg:grid-cols-[1fr_1.12fr] lg:pb-20">
        <div>
          <p className="text-[0.8125rem] font-medium tracking-[0.08em] text-muted uppercase sm:text-sm">{site.heroEyebrow}</p>
          <h1 className="mt-5 text-hero">
            {site.heroLines.map((line) => <span key={line} className="block sm:whitespace-nowrap">{line} </span>)}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl sm:leading-relaxed">{site.heroText}</p>
          <div className="mt-8 grid gap-x-3 gap-y-3 sm:grid-cols-[auto_auto] sm:justify-start">
            <div>
              <ButtonLink href={auditCta.href} className="w-full">{auditCta.label}</ButtonLink>
              <p className="mt-3 text-center text-[0.9375rem] sm:text-left text-muted">100% free. No obligation.</p>
            </div>
            <ButtonLink href="#services" variant="secondary" className="self-start">See What We Do</ButtonLink>
          </div>
        </div>
        <GrowthDashboard />
      </section>

      <section aria-label="Who we help" className="border-y border-line">
        <div className="shell flex flex-col gap-x-10 gap-y-3 py-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-muted">Made for local service businesses</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-1.5 text-lg">
            {trades.map((trade) => <li key={trade}>{trade}</li>)}
          </ul>
        </div>
      </section>

      <section id="services" aria-labelledby="services-title" className="shell section">
        <SectionIntro id="services-title" title="Three ways we help you win more work">
          Start with the one you need most. You can add another whenever you&apos;re ready.
        </SectionIntro>
        <div className="mt-10"><ServiceShowcase /></div>
      </section>

      <section aria-labelledby="examples" className="border-t border-line">
        <div className="shell section">
          <SectionIntro id="examples" title="See What Your Business Could Look Like">
            Four websites for four made-up businesses. Pick a trade, then open the site and use it.
          </SectionIntro>
          <div className="enter mt-8"><ConceptExplorer /></div>
        </div>
      </section>

      <AuditOffer />

      <section aria-labelledby="transformation" className="shell section">
        <SectionIntro id="transformation" title="Same business, better first impression">
          Drag the handle to see a dated website become one customers can trust and use.
        </SectionIntro>
        <div className="mt-10"><WebsiteTransformation /></div>
      </section>

      {site.features.receptionistDemo && (
        <section aria-labelledby="receptionist" className="border-t border-line">
          <div className="shell section">
            <SectionIntro id="receptionist" title="A receptionist for when you're on the job">
              Pick a business and play the customer. Ask a question, report an emergency or request an appointment, and see what the owner gets.
            </SectionIntro>
            <div className="mt-10"><ReceptionistDemo /></div>
          </div>
        </section>
      )}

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
              Your final price depends on the size of the project and how much you use. You&apos;ll have it in writing before any work begins.
            </SectionIntro>
            <ButtonLink href="/pricing" variant="secondary" className="mt-8">Compare what you get</ButtonLink>
          </div>
          <PriceList />
        </div>
      </section>

      <section aria-labelledby="faq" className="border-t border-line">
        <div className="shell section grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div>
            <SectionIntro id="faq" title="Questions owners ask">Something else on your mind? Send us a message.</SectionIntro>
            <ButtonLink href="/contact" variant="secondary" className="mt-8">Ask a question</ButtonLink>
          </div>
          <FaqList items={faqs} />
        </div>
      </section>

      <AuditBanner />
      <FaqJsonLd />
    </>
  );
}
