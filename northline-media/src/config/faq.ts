import { formatPrice, services } from "./services";
import { site, type PolicyKey } from "./site";

export type Faq = {
  question: string;
  answer: string;
  /** Adds a business decision to the answer. While undecided, a placeholder is shown. */
  policy?: PolicyKey;
};

const [website, seo, receptionist] = services.map((service) => formatPrice(service.price));

export const faqs: Faq[] = [
  { question: "What is included in the free audit?", answer: "We review your website's speed, how it works on a phone, your Google Business Profile and how you compare with local competitors. You get a short list of what we would fix first, and why.", policy: "auditTurnaround" },
  { question: "Do I need an existing website?", answer: "No. If you don't have one, leave the website field blank. We'll look at your Google presence and your competitors instead, and suggest where to start." },
  { question: "How much does a website cost?", answer: `Websites start at ${website.amount} as a one-time project. The number of pages, writing, photography and features such as online booking affect the final price. You get a written quote before any work begins.` },
  { question: "How long does SEO take?", answer: "Fixes to your Google Business Profile can show up fairly quickly. Competitive searches usually take months of steady work. Nobody can guarantee a position on Google, so we report what we did and what changed each month." },
  { question: "Can I keep my existing domain?", answer: "Yes. A new website can use the domain you already have. It stays registered in your name, and we only need it pointed to the new site." },
  { question: "Who owns my website?", answer: "Your domain name and business content are yours. Your written agreement will set out ownership of the finished website.", policy: "websiteOwnership" },
  { question: "Are there additional hosting costs?", answer: "Every website needs hosting and a domain name, and those are separate from the design price. We list any such costs in your quote.", policy: "hosting" },
  { question: "How does an AI receptionist work?", answer: "Calls are forwarded to an automated assistant when you can't pick up. It says it's an AI, answers common questions using information you approve, takes the caller's details and sends you a summary. You confirm any appointment yourself." },
  { question: "Are there monthly contracts?", answer: `Websites are one-time projects. Local SEO (from ${seo.amount}${seo.suffix}) and AI receptionists (from ${receptionist.amount}${receptionist.suffix}) are billed monthly.`, policy: "contractLength" },
  { question: "Can I cancel my subscription?", answer: "Cancellation terms will be written in your agreement, so you can read them before you sign up.", policy: "cancellation" },
];

/** Answers with nothing left to confirm. Only these go into structured data. */
export const settledFaqs = faqs.filter((faq) => !faq.policy || site.policies[faq.policy]);
