import { AuditBanner } from "@/components/layout/audit-banner";
import { ServiceShowcase } from "@/components/services/service-showcase";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/section-intro";
import { auditCta } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description: "Website development, local SEO and AI receptionists for local service businesses. See what each service does for you and what it costs to start.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Get found, look the part, answer every call" actions={<><ButtonLink href={auditCta.href}>{auditCta.label}</ButtonLink><ButtonLink href="/pricing" variant="secondary">Compare prices</ButtonLink></>}>
        A website that explains your work, search visibility that brings people to it, and a receptionist that picks up when you can&apos;t.
      </PageHeader>
      <section aria-labelledby="all-services" className="shell pb-[clamp(4rem,7.5vw,7rem)]">
        <h2 id="all-services" className="sr-only">All services</h2>
        <ServiceShowcase />
      </section>
      <AuditBanner title="Not sure where to start?" />
    </>
  );
}
