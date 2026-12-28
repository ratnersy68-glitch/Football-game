import { PageHeader } from "@/components/ui/section-intro";
import { site } from "@/config/site";

export type LegalSection = { title: string; paragraphs?: string[]; items?: string[] };

export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHeader title={title}>{intro}</PageHeader>
      <div className="shell pb-[clamp(4.5rem,9vw,8.5rem)]">
        {site.legal.isDraft && (
          <div role="note" className="mb-14 max-w-3xl rounded-md border border-accent bg-panel p-6">
            <p className="text-lg font-medium">Draft for review. Not in effect.</p>
            <p className="mt-2 leading-relaxed text-muted">
              This is a starting template and not legal advice. A qualified lawyer should review and complete it, including every item in [brackets], before this website is published.
            </p>
          </div>
        )}
        <div className="max-w-3xl">
          {sections.map((section) => (
            <section key={section.title} className="mb-11">
              <h2 className="text-2xl tracking-tight">{section.title}</h2>
              {section.paragraphs?.map((text) => <p key={text} className="mt-4 text-lg leading-relaxed text-muted">{text}</p>)}
              {section.items && (
                <ul className="mt-4 grid list-disc gap-2.5 pl-5 text-lg leading-relaxed text-muted marker:text-accent">
                  {section.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
