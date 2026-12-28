import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { formatPrice, servicePath, type Service } from "@/config/services";

/** The whole card is clickable through the heading link's stretched hit area. */
export function ServiceCard({ service }: { service: Service }) {
  const price = formatPrice(service.price);
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-md border border-line bg-panel p-6 transition-colors duration-200 focus-within:border-accent hover:border-accent sm:p-8">
      <span aria-hidden="true" className="corner origin-top-right transition-transform duration-300 ease-out group-focus-within:scale-150 group-hover:scale-150" />
      <ArrowUpRight aria-hidden="true" className="absolute top-2 right-2 size-5 text-ink" />
      <h3 className="pr-12 font-display text-[1.375rem] leading-tight font-semibold tracking-tight">
        <Link href={servicePath(service.id)} className="outline-none after:absolute after:inset-0">{service.title}</Link>
      </h3>
      <p className="mt-3 leading-relaxed text-muted">{service.summary}</p>
      <ul className="mt-7 mb-8 grid gap-2.5">
        {service.features.map((feature) => (
          <li key={feature.name} className="flex gap-3">
            <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2.5} />
            {feature.name}
          </li>
        ))}
      </ul>
      <p className="mt-auto border-t border-line pt-5">
        <span className="text-muted">Starting at </span>
        <span className="text-xl font-medium">{price.amount}</span>
        <span className="text-muted">{price.suffix}</span>
      </p>
    </article>
  );
}
