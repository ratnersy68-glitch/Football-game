import { AuditBanner } from "@/components/layout/audit-banner";
import { CustomPackage, PricingCards } from "@/components/services/pricing";
import { PageHeader } from "@/components/ui/section-intro";
import { formatPrice, services } from "@/config/services";
import { pageMetadata } from "@/lib/seo";

const priceSummary = services.map((service) => `${service.name} from ${formatPrice(service.price).amount}${formatPrice(service.price).suffix}`).join(", ");

export const metadata = pageMetadata({
  title: "Pricing",
  description: `${priceSummary}. Final pricing depends on project scope and usage.`,
  path: "/pricing",
});

const notes = [
  { title: "Prices start here", body: "Final pricing depends on the scope of your project and, for monthly services, how much you use. A larger site or a busy phone line costs more than a small one." },
  { title: "Quoted before work begins", body: "After your free consultation you get a written quote. It lists what's included, what isn't and any third-party costs." },
  { title: "Combine what you need", body: "You can take one service or all three, and add another later." },
];

export default function PricingPage() {
  return (
    <>
      <PageHeader title="Pricing you can plan around">
        Every service has a starting price. Your exact quote follows a free consultation, and you approve it before we start.
      </PageHeader>
      <section aria-label="Service pricing" className="shell grid gap-5 pb-20">
        <PricingCards />
        <CustomPackage />
      </section>
      <section aria-labelledby="price-notes" className="shell pb-[clamp(4.5rem,9vw,8.5rem)]">
        <h2 id="price-notes" className="text-heading">How quotes work</h2>
        <div className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-3">
          {notes.map((note) => (
            <div key={note.title} className="border-t border-line-strong pt-5">
              <h3 className="text-lg font-medium">{note.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{note.body}</p>
            </div>
          ))}
        </div>
      </section>
      <AuditBanner title="Get a price for your business" />
    </>
  );
}
