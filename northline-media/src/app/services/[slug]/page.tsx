import { Plus } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { ReceptionistDemo } from "@/components/demos/receptionist-demo";
import { SeoAudit } from "@/components/demos/seo-audit";
import { WebsiteTransformation } from "@/components/demos/website-transformation";
import { AuditBanner } from "@/components/layout/audit-banner";
import { ServiceJsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader, SectionIntro } from "@/components/ui/section-intro";
import { formatPrice, getService, servicePath, services, type ServiceId } from "@/config/services";
import { auditCta } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

const demos: Record<ServiceId, ComponentType> = {
  "website-development": WebsiteTransformation,
  "local-seo": SeoAudit,
  "ai-receptionist": ReceptionistDemo,
};

export const dynamicParams = false;
export const generateStaticParams = () => services.map((service) => ({ slug: service.id }));

export async function generateMetadata({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) return {};
  const price = formatPrice(service.price);
  return pageMetadata({
    title: `${service.name} for Service Businesses`,
    description: `${service.summary} Starting at ${price.amount}${price.suffix}.`,
    path: servicePath(service.id),
  });
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const { page } = service;
  const price = formatPrice(service.price);
  const Demo = demos[service.id];
  const quoteHref = `${auditCta.href}?service=${service.id}`;

  return (
    <>
      <PageHeader title={page.headline} actions={<><ButtonLink href={quoteHref}>{auditCta.label}</ButtonLink><ButtonLink href="#demo" variant="secondary">Try the demo</ButtonLink></>}>
        {page.intro}
      </PageHeader>

      <div className="border-y border-line">
        <dl className="shell grid sm:grid-cols-[auto_1fr]">
          <div className="py-6 sm:pr-14">
            <dt className="text-muted">{service.name}, starting at</dt>
            <dd className="mt-1 text-2xl font-medium">{price.amount}<span className="text-base font-normal text-muted">{price.suffix}</span></dd>
          </div>
          <div className="border-t border-line py-6 sm:border-t-0 sm:border-l sm:pl-14">
            <dt className="text-muted">Best for</dt>
            <dd className="mt-1 max-w-xl text-lg">{service.bestFor}</dd>
          </div>
        </dl>
      </div>

      <section aria-labelledby="included" className="shell section">
        <SectionIntro id="included" title={page.includedHeading} />
        <ul className="mt-12 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {service.features.map((feature) => (
            <li key={feature.name} className="border-t border-line-strong pt-5 pb-10">
              <h3 className="text-lg font-medium">{feature.name}</h3>
              <p className="mt-2 leading-relaxed text-muted">{feature.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="demo" aria-labelledby="demo-heading" className="border-t border-line">
        <div className="shell section">
          <SectionIntro id="demo-heading" title={page.demoHeading}>{page.demoIntro}</SectionIntro>
          <div className="mt-10"><Demo /></div>
        </div>
      </section>

      <section aria-labelledby="price-heading" className="border-t border-line">
        <div className="shell section grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div>
            <SectionIntro id="price-heading" title="What shapes your price">
              {price.amount}{price.suffix} is the starting point. Your quote depends on:
            </SectionIntro>
            <ul className="mt-5 grid list-disc gap-2.5 pl-5 text-lg marker:text-accent">
              {page.priceFactors.map((factor) => <li key={factor}>{factor}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-heading">Common questions</h2>
            <div className="mt-6 border-t border-line-strong">
              {page.faqs.map((faq) => (
                <details key={faq.question} className="group border-b border-line">
                  <summary className="flex list-none items-center justify-between gap-6 rounded-sm py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <Plus aria-hidden="true" className="size-5 shrink-0 text-accent transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="max-w-2xl pr-10 pb-6 leading-relaxed text-muted">{faq.answer}</p>
                </details>
              ))}
            </div>
            <p className="mt-8 text-muted">
              Also see{" "}
              {services.filter((other) => other.id !== service.id).map((other, index) => (
                <span key={other.id}>
                  {index > 0 && " and "}
                  <Link href={servicePath(other.id)} className="text-text underline underline-offset-4 hover:text-accent-hover">{other.title}</Link>
                </span>
              ))}.
            </p>
          </div>
        </div>
      </section>

      <AuditBanner href={quoteHref} title="Let's look at your business first" />
      <ServiceJsonLd service={service} />
    </>
  );
}
