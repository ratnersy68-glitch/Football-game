import { AuditBanner } from "@/components/layout/audit-banner";
import { ServiceCard } from "@/components/services/service-card";
import { PageHeader } from "@/components/ui/section-intro";
import { services } from "@/config/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description: "Website development, local SEO and AI receptionists for local service businesses. See what each service includes and what it costs to start.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Get found, look the part, answer every call">
        A website that explains your work, search visibility that brings people to it, and a receptionist that picks up when you can&apos;t.
      </PageHeader>
      <section aria-label="All services" className="shell pb-[clamp(4.5rem,9vw,8.5rem)]">
        <h2 className="sr-only">All services</h2>
        <div className="grid gap-5 lg:grid-cols-3">
          {services.map((service) => <ServiceCard key={service.id} service={service} />)}
        </div>
      </section>
      <AuditBanner title="Not sure where to start?" />
    </>
  );
}
