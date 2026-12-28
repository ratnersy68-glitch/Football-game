import { AuditBanner } from "@/components/layout/audit-banner";
import { CustomPackage, PricingCards, PricingComparison } from "@/components/services/pricing";
import { FaqList } from "@/components/ui/faq-list";
import { PageHeader, SectionIntro } from "@/components/ui/section-intro";
import { faqs } from "@/config/faq";
import { formatPrice, services } from "@/config/services";
import { pageMetadata } from "@/lib/seo";

const priceSummary = services.map((service) => `${service.name} from ${formatPrice(service.price).amount}${formatPrice(service.price).suffix}`).join(", ");

export const metadata = pageMetadata({
  title: "Pricing",
  description: `${priceSummary}. Final pricing depends on project scope and usage.`,
  path: "/pricing",
});

const moneyFaqs = faqs.filter((faq) => /cost|contract|cancel|owns/i.test(faq.question));

export default function PricingPage() {
  return (
    <>
      <PageHeader title="Pricing you can plan around">
        These are starting prices. Your final price depends on the scope of the project and how much you use, and you approve a written quote before we start.
      </PageHeader>
      <section aria-label="Service pricing" className="shell grid gap-5">
        <PricingCards />
        <CustomPackage />
      </section>
      <section aria-labelledby="compare" className="shell section">
        <SectionIntro id="compare" title="What to expect from each service" />
        <div className="mt-10"><PricingComparison /></div>
      </section>
      <section aria-labelledby="pricing-faq" className="border-t border-line">
        <div className="shell section grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <SectionIntro id="pricing-faq" title="Questions about cost" />
          <FaqList items={moneyFaqs} />
        </div>
      </section>
      <AuditBanner title="Find out what you actually need" />
    </>
  );
}
