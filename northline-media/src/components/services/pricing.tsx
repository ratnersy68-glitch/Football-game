import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { customPackage, formatPrice, servicePath, services } from "@/config/services";
import { auditCta } from "@/config/site";

/** Compact price list for the homepage. */
export function PriceList() {
  return (
    <ul className="border-t border-line-strong">
      {services.map((service) => {
        const price = formatPrice(service.price);
        return (
          <li key={service.id} className="border-b border-line">
            <Link href={servicePath(service.id)} className="group grid items-baseline gap-x-6 gap-y-1 py-6 transition-colors sm:grid-cols-[1fr_auto_1.5rem]">
              <span className="font-display text-xl font-semibold tracking-tight group-hover:text-accent-hover sm:text-2xl">{service.name}</span>
              <span className="text-lg"><span className="text-muted">From </span>{price.amount}<span className="text-muted">{price.suffix}</span></span>
              <ArrowRight aria-hidden="true" className="hidden size-5 self-center text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent-hover sm:block" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function PricingCards() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {services.map((service) => {
        const price = formatPrice(service.price);
        return (
          <article key={service.id} className="flex flex-col rounded-md border border-line bg-panel p-6 sm:p-8">
            <h2 className="text-xl tracking-tight">{service.name}</h2>
            <p className="mt-6 text-muted">Starting at</p>
            <p className="mt-1">
              <span className="font-display text-5xl font-semibold tracking-tight">{price.amount}</span>
              <span className="text-lg text-muted">{price.suffix}</span>
            </p>
            <p className="mt-6 leading-relaxed text-muted">{service.bestFor}</p>
            <div className="mt-6 mb-8 border-t border-line pt-6">
              <h3 className="text-[0.9375rem] font-medium">What changes the price</h3>
              <ul className="mt-3 grid list-disc gap-2 pl-4 text-[0.9375rem] text-muted marker:text-accent">
                {service.page.priceFactors.map((factor) => <li key={factor}>{factor}</li>)}
              </ul>
            </div>
            <div className="mt-auto grid gap-2">
              <ButtonLink href={`${auditCta.href}?service=${service.id}`} aria-label={`Request a quote for ${service.name}`}>Request a quote</ButtonLink>
              <ButtonLink href={servicePath(service.id)} variant="secondary" aria-label={`See what's included in ${service.name}`}>See what&apos;s included</ButtonLink>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function CustomPackage() {
  return (
    <div className="flex flex-col gap-6 rounded-md border border-line p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
      <div className="max-w-xl">
        <h2 className="text-2xl tracking-tight">{customPackage.title}</h2>
        <p className="mt-3 leading-relaxed text-muted">{customPackage.body}</p>
      </div>
      <ButtonLink href={`${auditCta.href}?service=all`} variant="secondary" className="shrink-0">Plan a package</ButtonLink>
    </div>
  );
}
