import { LegalPage, type LegalSection } from "@/components/layout/legal-page";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: site.legal.isDraft ? "Privacy Policy (Draft)" : "Privacy Policy",
  description: `How ${site.name} collects and uses information submitted through this website.`,
  path: "/privacy",
  index: !site.legal.isDraft,
});

const contact = site.contact.email ?? "[privacy contact email]";

const sections: LegalSection[] = [
  { title: "Who we are", paragraphs: [`This policy covers the website operated by ${site.legal.entityName}, trading as ${site.name} ("we", "us"). Privacy questions can be sent to ${contact}.`] },
  {
    title: "Information you give us",
    paragraphs: ["We collect what you choose to submit through our forms:"],
    items: ["Your name, business name and email address", "Your website address, if you provide it", "Which of our services you were reading about when you opened the form", "The content of any message you send, and when you sent it"],
  },
  {
    title: "Information handled automatically",
    paragraphs: [
      "Our hosting provider processes technical details such as IP address and browser type to deliver the site and keep it secure. We use IP addresses briefly to limit repeated form submissions.",
      "At the time of this draft the website sets no advertising or analytics cookies. [If analytics is turned on, describe it here: which provider, what is recorded and how to opt out.]",
    ],
  },
  { title: "Website demonstrations", paragraphs: ["The receptionist demo runs entirely in your browser, and what you type into it is not sent to us. If live audits are enabled, the web address you enter is sent to Google PageSpeed Insights to produce the report."] },
  { title: "How we use your information", items: ["To reply to you and prepare the audit or quote you asked for", "To provide services you agree to", "To protect the website from spam and misuse", "To meet legal obligations"] },
  { title: "Who we share it with", paragraphs: ["We do not sell your information. We share it with providers who help us run the website and respond to you: [hosting provider], Resend, which delivers form submissions to our inbox, Google, which hosts that inbox, and [CRM, if used]. We may also disclose it where the law requires."] },
  { title: "How long we keep it", paragraphs: ["We keep inquiries for [retention period], then delete them unless you become a client or we must keep them by law."] },
  { title: "Your choices and rights", paragraphs: [`Depending on where you live, you may have the right to access, correct, delete or receive a copy of your information, or to object to its use. Contact ${contact} to make a request. [Add wording required by the laws that apply, such as state privacy laws, GDPR or UK GDPR.]`] },
  { title: "Changes to this policy", paragraphs: ["We will post updates on this page with a new effective date. Effective date: [date]."] },
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy policy" intro="What we collect through this website, why we collect it and the choices you have." sections={sections} />;
}
