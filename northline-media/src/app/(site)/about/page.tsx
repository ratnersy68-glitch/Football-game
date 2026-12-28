import Image from "next/image";
import { Mark } from "@/components/brand/logo";
import { AuditBanner } from "@/components/layout/audit-banner";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/section-intro";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description: `${site.name} is a modern digital agency focused on practical technology that helps local service businesses grow.`,
  path: "/about",
});

const commitments = [
  { title: "Plain language", body: "You'll know what we're doing and why, without needing to learn the jargon." },
  { title: "Honest expectations", body: "We don't promise rankings or invent results. When something is uncertain, we say so." },
  { title: "Useful before clever", body: "New technology earns its place by saving you time or bringing in work. If a simpler tool does the job, we'll suggest that." },
  { title: "Written scope and price", body: "Every project starts with a clear quote, so there are no surprises halfway through." },
  { title: "New, and open about it", body: "We're a new agency, so we have no client results to show yet. Our example sites and demonstrations are our own work, and they're labelled that way." },
];

const { founder } = site;

export default function AboutPage() {
  return (
    <>
      <PageHeader title="Practical technology for local businesses">
        {site.name} is a digital agency for the people who fix, build, clean and maintain things. We help them look professional online, get found nearby and stay on top of inquiries.
      </PageHeader>
      <section aria-labelledby="why" className="border-t border-line">
        <div className="shell section grid items-center gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <Mark className="w-40 text-text sm:w-56 lg:w-full lg:max-w-sm" />
          <div>
            <h2 id="why" className="text-heading">Good work deserves to be found</h2>
            <div className="mt-6 grid gap-5 text-lg leading-relaxed text-muted">
              <p>Plenty of excellent tradespeople are hard to find online. Their website is years old, their listing has the wrong hours, and calls go to voicemail while they&apos;re on a roof.</p>
              <p>Those problems can be fixed with tools that already exist. The hard part is choosing the right ones, setting them up properly and keeping them running. That&apos;s our job.</p>
              <p>We keep our services to three so we can do them well: websites, local search and automated call handling.</p>
            </div>
          </div>
        </div>
      </section>
      {founder && (
        <section aria-labelledby="founder" className="border-t border-line">
          <div className="shell section grid items-start gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
            {founder.photo && <Image src={founder.photo} alt={founder.name} width={800} height={960} sizes="(min-width: 64rem) 480px, 100vw" className="rounded-md" />}
            <div>
              <h2 id="founder" className="text-heading">Meet {founder.name}</h2>
              <p className="mt-2 text-lg text-muted">{founder.role}</p>
              <div className="mt-6 grid gap-5 text-lg leading-relaxed text-muted">{founder.bio.map((text) => <p key={text}>{text}</p>)}</div>
            </div>
          </div>
        </section>
      )}
      <section aria-labelledby="commitments" className="border-t border-line">
        <div className="shell section">
          <h2 id="commitments" className="text-heading">How we work with you</h2>
          <dl className="mt-10 border-t border-line-strong">
            {commitments.map((item) => (
              <div key={item.title} className="grid gap-x-12 gap-y-2 border-b border-line py-7 md:grid-cols-[1fr_1.6fr]">
                <dt className="text-xl font-medium">{item.title}</dt>
                <dd className="text-lg leading-relaxed text-muted">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section aria-labelledby="see-work" className="border-t border-line">
        <div className="shell flex flex-col gap-6 py-14 md:flex-row md:items-center md:justify-between">
          <h2 id="see-work" className="max-w-xl text-heading">Judge us on the work</h2>
          <div className="flex flex-wrap gap-3"><ButtonLink href="/examples" variant="secondary">See example websites</ButtonLink><ButtonLink href="/pricing" variant="secondary">Compare prices</ButtonLink></div>
        </div>
      </section>
      <AuditBanner title="See where you stand online" />
    </>
  );
}
