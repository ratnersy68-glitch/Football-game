import { ArrowUpRight, Check } from "lucide-react";
import { WebsiteTransformation } from "@/components/demos/website-transformation";
import { AuditBanner } from "@/components/layout/audit-banner";
import { DesktopPreview, PhonePreview } from "@/components/portfolio/device-previews";
import { buttonClass } from "@/components/ui/button";
import { DemoLabel, PageHeader, SectionIntro } from "@/components/ui/section-intro";
import { conceptLabel, conceptPath, concepts } from "@/config/concepts";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Example Websites for Local Businesses",
  description: "Explore four interactive concept websites for landscaping, plumbing, roofing and electrical businesses, designed to show what yours could look like.",
  path: "/examples",
});

export default function ExamplesPage() {
  return (
    <>
      <PageHeader title="See what your business could look like" actions={<DemoLabel>{conceptLabel}</DemoLabel>}>
        Four websites for four made-up businesses. Each was designed from scratch around how its customers choose who to call. Open one and try it, on a computer or a phone.
      </PageHeader>
      <div className="border-t border-line">
        {concepts.map((concept, index) => (
          <section key={concept.slug} aria-labelledby={concept.slug} className="enter border-b border-line">
            <div className={cn("shell grid items-center gap-x-14 gap-y-10 py-14 lg:py-20", index % 2 === 1 ? "lg:grid-cols-[2fr_1fr]" : "lg:grid-cols-[1fr_2fr]")}>
              <div className={cn(index % 2 === 1 && "lg:order-2")}>
                <p className="text-muted">{concept.trade}</p>
                <h2 id={concept.slug} className="mt-2 text-heading">{concept.business}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">{concept.idea}</p>
                <ul className="mt-5 grid gap-2">
                  {concept.highlights.map((item) => <li key={item} className="flex gap-3"><Check aria-hidden="true" strokeWidth={2.75} className="mt-1 size-4 shrink-0 text-accent" />{item}</li>)}
                </ul>
                <a href={conceptPath(concept.slug)} className={buttonClass({}, "mt-7")}>Open the {concept.trade.toLowerCase()} site <ArrowUpRight aria-hidden="true" className="size-4.5" /></a>
              </div>
              <div className="relative pr-[9%] pb-[7%]">
                <DesktopPreview concept={concept} />
                <PhonePreview concept={concept} className="absolute right-0 bottom-0 w-[24%] min-w-24 shadow-2xl" />
              </div>
            </div>
          </section>
        ))}
      </div>
      <section aria-labelledby="transformation" className="shell section">
        <SectionIntro id="transformation" title="Already have a website?">Drag the handle to see what changes when an old site is rebuilt.</SectionIntro>
        <div className="mt-10"><WebsiteTransformation /></div>
      </section>
      <AuditBanner title="Let's plan yours" href="/free-audit?service=website-development" />
    </>
  );
}
