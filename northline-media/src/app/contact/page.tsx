import { ContactForm } from "@/components/forms/contact-form";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/section-intro";
import { auditCta, site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description: `Ask ${site.name} a question about websites, local SEO or AI receptionists for your business.`,
  path: "/contact",
});

const { email, phone, serviceArea } = site.contact;

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Ask us anything">Have a question about a service, a price or whether we&apos;re a fit? Send a message.</PageHeader>
      <div className="shell grid gap-12 pb-[clamp(4.5rem,9vw,8.5rem)] lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <ContactForm />
        <div>
          {(email || phone || serviceArea) && (
            <dl className="mb-10 grid gap-5">
              {email && <div><dt className="text-muted">Email</dt><dd className="text-lg"><a href={`mailto:${email}`} className="underline underline-offset-4">{email}</a></dd></div>}
              {phone && <div><dt className="text-muted">Phone</dt><dd className="text-lg"><a href={`tel:${(phone as string).replace(/[^\d+]/g, "")}`} className="underline underline-offset-4">{phone}</a></dd></div>}
              {serviceArea && <div><dt className="text-muted">Service area</dt><dd className="text-lg">{serviceArea}</dd></div>}
            </dl>
          )}
          <h2 className="text-2xl tracking-tight">Want us to review your website?</h2>
          <p className="mt-3 leading-relaxed text-muted">The free audit form asks a few more questions, so we can come back with something specific.</p>
          <ButtonLink href={auditCta.href} variant="secondary" className="mt-6">{auditCta.label}</ButtonLink>
        </div>
      </div>
    </>
  );
}
