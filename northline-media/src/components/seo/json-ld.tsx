import { formatPrice, servicePath, type Service } from "@/config/services";
import { site } from "@/config/site";
import { siteUrl } from "@/lib/env";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }}
    />
  );
}

const organizationId = () => `${siteUrl()}/#organization`;

export function OrganizationJsonLd() {
  return (
    <JsonLd
      data={{
        "@graph": [
          {
            "@type": "Organization",
            "@id": organizationId(),
            name: site.name,
            url: siteUrl(),
            logo: `${siteUrl()}/brand/logo-square.png`,
            description: site.description,
            ...(site.contact.email ? { email: site.contact.email } : {}),
            ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
            ...(Object.values(site.social).some(Boolean) ? { sameAs: Object.values(site.social).filter(Boolean) } : {}),
          },
          { "@type": "WebSite", name: site.name, url: siteUrl(), publisher: { "@id": organizationId() } },
        ],
      }}
    />
  );
}

export function ServiceJsonLd({ service }: { service: Service }) {
  const url = `${siteUrl()}${servicePath(service.id)}`;
  const monthly = service.price.period === "month";
  return (
    <JsonLd
      data={{
        "@graph": [
          {
            "@type": "Service",
            name: service.name,
            description: service.summary,
            url,
            provider: { "@id": organizationId(), "@type": "Organization", name: site.name },
            offers: {
              "@type": "Offer",
              url,
              priceSpecification: {
                "@type": monthly ? "UnitPriceSpecification" : "PriceSpecification",
                minPrice: service.price.amount,
                priceCurrency: "USD",
                description: `Starting at ${formatPrice(service.price).amount}${formatPrice(service.price).suffix}`,
                ...(monthly ? { unitCode: "MON" } : {}),
              },
            },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: siteUrl() },
              { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl()}/services` },
              { "@type": "ListItem", position: 3, name: service.name, item: url },
            ],
          },
          {
            "@type": "FAQPage",
            mainEntity: service.page.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          },
        ],
      }}
    />
  );
}
