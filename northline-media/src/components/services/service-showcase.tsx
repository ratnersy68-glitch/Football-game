import { ArrowRight, Check, MapPin, PhoneIncoming, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getConcept } from "@/config/concepts";
import { formatPrice, servicePath, services, type Service } from "@/config/services";
import { cn } from "@/lib/cn";

const [website, seo, receptionist] = services;

/** Three presentations, one per service, each showing what the customer gets. */
export function ServiceShowcase() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <article className="enter group relative grid overflow-hidden rounded-md border border-line bg-panel transition-colors hover:border-line-strong lg:col-span-2 lg:grid-cols-[1fr_1.15fr]">
        <Copy service={website} />
        <div className="relative min-h-72 overflow-hidden border-t border-line sm:min-h-96 lg:border-t-0 lg:border-l">
          <div className="absolute top-8 left-8 w-[150%] overflow-hidden rounded-md border border-line-strong shadow-2xl transition-transform duration-500 ease-out group-hover:-translate-x-2 group-hover:-translate-y-1 sm:top-12 sm:left-12 sm:w-[125%]">
            <Image src="/concepts/roofing-desktop.webp" alt={getConcept("roofing").alt} width={1440} height={900} sizes="(min-width: 64rem) 860px, 140vw" />
          </div>
          <p className="absolute right-3 bottom-3 rounded-sm bg-ink px-2.5 py-1 text-[0.8125rem]">Concept project</p>
        </div>
      </article>

      <article className="enter flex flex-col overflow-hidden rounded-md border border-line bg-raised transition-colors hover:border-line-strong">
        <SearchVisual />
        <Copy service={seo} />
      </article>

      <article className="enter flex flex-col overflow-hidden rounded-md bg-accent text-ink">
        <CallVisual />
        <Copy service={receptionist} onAccent />
      </article>
    </div>
  );
}

function Copy({ service, onAccent = false }: { service: Service; onAccent?: boolean }) {
  const price = formatPrice(service.price);
  const quiet = onAccent ? "text-ink" : "text-muted";
  return (
    <div className="flex flex-1 flex-col p-6 sm:p-9">
      <p className="font-medium">{service.title}</p>
      <h3 className="mt-3 font-display text-[1.6rem] leading-[1.12] font-semibold tracking-tight text-balance sm:text-3xl">{service.headline}</h3>
      <p className={cn("mt-4 max-w-md text-lg leading-relaxed", quiet)}>{service.summary}</p>
      <ul className="mt-6 mb-8 grid gap-2.5">
        {service.benefits.map((benefit) => (
          <li key={benefit} className="flex gap-3">
            <Check aria-hidden="true" className={cn("mt-1 size-4 shrink-0", onAccent ? "text-ink" : "text-accent")} strokeWidth={2.75} />
            {benefit}
          </li>
        ))}
      </ul>
      <div className={cn("mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t pt-5", onAccent ? "border-ink/40" : "border-line")}>
        <p><span className={quiet}>Starting at </span><span className="text-xl font-medium">{price.amount}</span><span className={quiet}>{price.suffix}</span></p>
        <Link href={servicePath(service.id)} className={cn("group/link inline-flex min-h-11 items-center gap-2 rounded-sm font-medium underline-offset-4 hover:underline", onAccent && "focus-visible:outline-ink")}>
          {service.cta}
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover/link:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}

const pins = [
  { x: 22, y: 62 }, { x: 80, y: 30 }, { x: 88, y: 70 },
];

function SearchVisual() {
  return (
    <div className="relative h-72 overflow-hidden border-b border-line" role="img" aria-label="Illustration of a local search for a landscaper, with one business highlighted on a map">
      <svg viewBox="0 0 600 288" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden="true">
        <rect width="600" height="288" fill="#1d2125" />
        <path d="M-10 214C90 190 150 250 260 226S430 150 610 196V300H-10Z" fill="#173247" />
        <path d="M392 20h120v84H392zM60 26h96v66H60z" fill="#22352a" />
        <g stroke="#3a4046" fill="none" strokeLinecap="round">
          <path strokeWidth="14" d="M-10 130H610M330-10V300" />
          <path strokeWidth="7" d="M180-10V300M480-10V300M-10 60H610M20-10 250 300" />
        </g>
      </svg>
      {pins.map((pin) => <span key={pin.x} aria-hidden="true" className="absolute size-3 rounded-full border-2 border-raised bg-muted" style={{ left: `${pin.x}%`, top: `${pin.y}%` }} />)}
      <div aria-hidden="true" className="absolute inset-x-5 top-5 flex items-center gap-3 rounded-sm bg-white px-4 py-3 text-ink sm:right-auto sm:w-80">
        <Search className="size-4.5" /> landscaper near me
      </div>
      <div aria-hidden="true" className="absolute top-[45%] left-[36%] flex items-center gap-2.5">
        <MapPin className="size-11 fill-accent text-ink" strokeWidth={1.5} />
        <span className="rounded-sm bg-ink px-3 py-2 leading-tight"><span className="block font-medium">Your business</span><span className="text-sm text-muted">Open now</span></span>
      </div>
      <p className="absolute right-3 bottom-3 rounded-sm bg-ink px-2.5 py-1 text-[0.8125rem]">Illustration</p>
    </div>
  );
}

function CallVisual() {
  return (
    <div className="relative flex h-72 items-end border-b border-ink/40 px-6 sm:px-9">
      <div className="w-full max-w-md rounded-t-md bg-ink p-5 text-text sm:p-6">
        <p className="flex items-center gap-2.5 text-[0.9375rem] text-muted"><PhoneIncoming aria-hidden="true" className="size-4.5 text-accent" /> Answered while you were on a job</p>
        <p className="mt-3 text-lg leading-snug font-medium">Sam Carter has a blocked kitchen drain and asked for Friday morning.</p>
        <p className="mt-3 border-t border-line pt-3 text-[0.9375rem] text-muted">Example call summary. Call back on 555-0142.</p>
      </div>
      <p className="absolute top-3 right-3 rounded-sm bg-ink px-2.5 py-1 text-[0.8125rem] text-text">Illustration</p>
    </div>
  );
}
