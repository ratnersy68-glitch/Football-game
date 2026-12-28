import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { PolicyNote } from "@/components/ui/policy-note";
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
          <article key={service.id} className="flex flex-col rounded-md border border-line bg-panel p-6 transition-colors hover:border-line-strong sm:p-8">
            <h2 className="text-xl tracking-tight">{service.name}</h2>
            <p className="mt-5 text-muted">Starting at</p>
            <p className="mt-1">
              <span className="font-display text-5xl font-semibold tracking-tight">{price.amount}</span>
              <span className="text-lg text-muted">{price.suffix}</span>
            </p>
            <p className="mt-5 leading-relaxed text-muted">{service.bestFor}</p>
            <h3 className="mt-6 border-t border-line pt-6 font-medium">What you get</h3>
            <ul className="mt-3 mb-8 grid gap-2.5">
              {service.pricing.included.map((item) => (
                <li key={item} className="flex gap-3"><Check aria-hidden="true" strokeWidth={2.75} className="mt-1 size-4 shrink-0 text-accent" />{item}</li>
              ))}
            </ul>
            <div className="mt-auto grid gap-2">
              <ButtonLink href={`${auditCta.href}?service=${service.id}`} aria-label={`${auditCta.label}, ${service.name}`}>{auditCta.label}</ButtonLink>
              <ButtonLink href={servicePath(service.id)} variant="secondary" aria-label={`Read the details, ${service.name}`}>Read the details</ButtonLink>
            </div>
          </article>
        );
      })}
    </div>
  );
}

const rows = [
  { label: "How you pay", value: (service: (typeof services)[number]) => (service.price.period === "month" ? "Monthly" : "Once, as a project") },
  { label: "What happens first", value: (service: (typeof services)[number]) => service.pricing.first },
  { label: "What continues", value: (service: (typeof services)[number]) => service.pricing.ongoing },
  { label: "What moves the price", value: (service: (typeof services)[number]) => service.page.priceFactors.join("; ") },
  { label: "What can cost extra", value: (service: (typeof services)[number]) => service.pricing.extras },
];

/** Side by side on wide screens. On phones each service becomes its own list. */
export function PricingComparison() {
  return (
    <>
      <table className="hidden w-full table-fixed border-collapse text-left lg:table">
        <caption className="sr-only">Comparison of the three services</caption>
        <thead>
          <tr className="border-b border-line-strong">
            <td className="w-1/5" />
            {services.map((service) => <th key={service.id} scope="col" className="pr-8 pb-4 text-lg font-medium">{service.name}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-line align-top">
              <th scope="row" className="py-5 pr-6 font-medium">{row.label}</th>
              {services.map((service) => <td key={service.id} className="py-5 pr-8 leading-relaxed text-muted">{row.value(service)}</td>)}
            </tr>
          ))}
          <tr className="align-top">
            <th scope="row" className="py-5 pr-6 font-medium">Terms</th>
            {services.map((service) => (
              <td key={service.id} className="py-5 pr-8 leading-relaxed text-muted">
                {service.pricing.policies.map((policy) => <span key={policy} className="mb-2 block"><PolicyNote policy={policy} /></span>)}
              </td>
            ))}
          </tr>
        </tbody>
      </table>

      <div className="grid gap-10 lg:hidden">
        {services.map((service) => (
          <section key={service.id}>
            <h3 className="border-b border-line-strong pb-3 text-xl font-medium">{service.name}</h3>
            <dl>
              {rows.map((row) => (
                <div key={row.label} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[1fr_2fr] sm:gap-6">
                  <dt className="font-medium">{row.label}</dt>
                  <dd className="leading-relaxed text-muted">{row.value(service)}</dd>
                </div>
              ))}
              <div className="grid gap-1 py-4 sm:grid-cols-[1fr_2fr] sm:gap-6">
                <dt className="font-medium">Terms</dt>
                <dd className="leading-relaxed text-muted">
                  {service.pricing.policies.map((policy) => <span key={policy} className="mb-1 block"><PolicyNote policy={policy} /></span>)}
                </dd>
              </div>
            </dl>
          </section>
        ))}
      </div>
    </>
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
