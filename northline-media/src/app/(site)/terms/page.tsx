import { LegalPage, type LegalSection } from "@/components/layout/legal-page";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: site.legal.isDraft ? "Terms of Service (Draft)" : "Terms of Service",
  description: `Terms that apply to the ${site.name} website and services.`,
  path: "/terms",
  index: !site.legal.isDraft,
});

const contact = site.contact.email ?? "[contact email]";

const sections: LegalSection[] = [
  { title: "About these terms", paragraphs: [`These terms cover your use of this website, operated by ${site.legal.entityName}, trading as ${site.name}. Paid work is governed by the written proposal or agreement you approve. If the two conflict, that agreement comes first.`] },
  { title: "Quotes and pricing", paragraphs: ["Prices on this website are starting prices. They are not a binding offer. Your final price depends on scope and usage and is set out in a written quote.", "Domain names, third-party software, advertising spend and phone usage may be billed separately. Your quote will say so."] },
  { title: "Payment and cancellation", paragraphs: ["[State deposit, payment schedule, late payment terms, billing date for monthly services, minimum term if any, notice period and refund policy.]"] },
  { title: "Your responsibilities", items: ["Give us accurate information and timely feedback", "Make sure you have the right to use any text, photos and logos you send us", "Follow the laws and licensing rules that apply to your business"] },
  { title: "Results", paragraphs: ["We do not guarantee search rankings, traffic, leads or revenue. Search engines and other platforms are outside our control and change without notice."] },
  { title: "AI receptionist services", paragraphs: ["Automated systems can misunderstand callers or make mistakes. They are not suitable for emergency services. You are responsible for reviewing the information provided to the system and for the caller notices and consents that apply in your location. [Confirm call recording, AI disclosure and telemarketing requirements.]"] },
  { title: "Demonstrations on this website", paragraphs: ["Demonstrations use fictional businesses and illustrative data unless a report is clearly labelled as measured. They do not represent client results."] },
  { title: "Ownership", paragraphs: ["[State when ownership of the finished website and content passes to the client, which tools or components remain ours or a third party's, and any portfolio rights.]"] },
  { title: "Liability", paragraphs: ["[Add limitation of liability, warranty and indemnity wording reviewed by a lawyer for your jurisdiction.]"] },
  { title: "Governing law", paragraphs: [`These terms are governed by the laws of ${site.legal.governingLaw}. Effective date: [date].`] },
  { title: "Contact", paragraphs: [`Questions about these terms can be sent to ${contact}.`] },
];

export default function TermsPage() {
  return <LegalPage title="Terms of service" intro="The terms for using this website and an outline of how we work with clients." sections={sections} />;
}
