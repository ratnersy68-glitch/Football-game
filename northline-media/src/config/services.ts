import type { PolicyKey } from "./site";

export type ServiceId = "website-development" | "local-seo" | "ai-receptionist";

export type Service = {
  id: ServiceId;
  name: string;
  title: string;
  price: { amount: number; period: "one-time" | "month" };
  headline: string;
  summary: string;
  benefits: string[];
  cta: string;
  bestFor: string;
  features: { name: string; detail: string }[];
  /** What the pricing page compares. */
  pricing: {
    included: string[];
    first: string;
    ongoing: string;
    extras: string;
    policies: PolicyKey[];
  };
  page: {
    includedHeading: string;
    demoHeading: string;
    demoIntro: string;
    /** What the demonstration is, compared with the service a customer receives. */
    demoNote: string;
    priceFactors: string[];
    faqs: { question: string; answer: string }[];
  };
};

export const services: Service[] = [
  {
    id: "website-development",
    name: "Website Development",
    title: "Website Development",
    price: { amount: 499, period: "one-time" },
    headline: "Turn website visitors into customers.",
    summary: "A website that shows the quality of your work and makes it easy to call or ask for a quote.",
    benefits: [
      "Professional first impression",
      "Mobile-friendly design",
      "Clear customer inquiry forms",
      "Faster loading",
      "Easy-to-find contact information",
    ],
    cta: "See website development",
    bestFor: "Businesses with no website, or one that no longer represents their work.",
    features: [
      { name: "Custom website design", detail: "Designed around your services, your area and your photos. We don't drop your logo into a stock template." },
      { name: "Mobile-friendly layout", detail: "Laid out for phones first, with tap-to-call and text that reads without zooming." },
      { name: "Fast loading pages", detail: "Compressed images and lean code, so pages open quickly on a mobile connection." },
      { name: "Inquiry forms", detail: "Short forms that send the details you need to quote a job straight to your inbox." },
      { name: "Basic technical SEO", detail: "Page titles, descriptions and a sitemap, so Google can read and list the site." },
      { name: "Clear calls to action", detail: "Every page gives visitors an obvious next step: call, book or request a quote." },
    ],
    pricing: {
      included: ["Website design", "Works on phones, tablets and computers", "Contact forms", "Basic technical SEO", "Written project scope before work begins"],
      first: "Consultation, written scope and design",
      ongoing: "None required. Hosting and maintenance are arranged separately.",
      extras: "Domain name, hosting, extra pages, copywriting, photography and booking tools",
      policies: ["hosting", "websiteOwnership"],
    },
    page: {
      includedHeading: "What goes into every website",
      demoHeading: "See the difference a rebuild makes",
      demoIntro: "Drag the handle to compare an old website with a new one.",
      demoNote: "Both versions belong to a fictional landscaping company we made up. Four full example websites are there to explore too.",
      priceFactors: ["Number of pages", "Copywriting and photography", "Online booking, payments or other integrations", "Moving content from an existing site"],
      faqs: [
        { question: "What does the starting price cover?", answer: "It covers a small site with the essentials listed above. After the consultation you get a written quote for your exact scope, before any work begins." },
        { question: "Do I need to have text and photos ready?", answer: "It helps, but it isn't required. We can work from a conversation about your business. Photos of your real work are always better than stock images, so we'll suggest what to shoot." },
        { question: "What costs are separate?", answer: "Your domain name, hosting and any paid third-party tools are billed by their providers. We list them in your quote so you know the full cost up front." },
      ],
    },
  },
  {
    id: "local-seo",
    name: "Local SEO",
    title: "Local SEO",
    price: { amount: 199, period: "month" },
    headline: "Get found when customers need you.",
    summary: "Steady monthly work on your website and Google profile, so nearby customers are more likely to find you.",
    benefits: [
      "Improved local search visibility",
      "Google Business Profile optimization",
      "Relevant local keywords",
      "Competitor analysis",
      "Monthly performance reporting",
    ],
    cta: "See local SEO",
    bestFor: "Businesses with a website that isn't showing up for the services they offer.",
    features: [
      { name: "Google Business Profile", detail: "Accurate categories, services, hours and photos on the profile customers see in Maps." },
      { name: "Local keywords", detail: "The phrases people in your area type when they need the work you do." },
      { name: "Better page content", detail: "Clearer titles, headings and copy on the service and location pages that matter." },
      { name: "Consistent listings", detail: "The same name, address and phone number everywhere your business appears." },
      { name: "Competitor analysis", detail: "Who appears above you for key searches, and what their pages and profiles do well." },
      { name: "Monthly reporting", detail: "A plain-language report on what we changed, what moved and what comes next." },
    ],
    pricing: {
      included: ["Initial optimization of your site and profile", "Ongoing monthly improvements", "Local keyword research", "Google Business Profile support", "Monthly report in plain language"],
      first: "Profile, website and listing cleanup",
      ongoing: "Page and profile improvements, plus a monthly report",
      extras: "New pages beyond the agreed scope, paid directories and advertising spend",
      policies: ["contractLength", "cancellation"],
    },
    page: {
      includedHeading: "What we work on each month",
      demoHeading: "See what an audit looks at",
      demoIntro: "A plain-English report that shows where a business is losing customers online.",
      demoNote: "The report is a sample unless it says it was measured by Google. We can't guarantee rankings, and nobody honestly can.",
      priceFactors: ["How many towns or areas you serve", "How many services you want to be found for", "How competitive your local market is", "The current state of your website and listings"],
      faqs: [
        { question: "Can you guarantee a top position on Google?", answer: "No, and nobody can. Google decides rankings. What we can commit to is the work itself, done consistently and reported clearly each month." },
        { question: "How long before I see a change?", answer: "It depends on your market and your starting point. Profile fixes can show up fairly quickly, while competitive searches usually take months. Your report shows progress along the way." },
        { question: "Do I need a new website first?", answer: "Not always. If your current site can be improved, we'll start there. If it is holding you back, we'll explain why and what a rebuild would cost." },
      ],
    },
  },
  {
    id: "ai-receptionist",
    name: "AI Receptionist",
    title: "AI Receptionists",
    price: { amount: 299, period: "month" },
    headline: "Never let a missed call become a missed opportunity.",
    summary: "When you're on a job, an automated receptionist answers, helps the caller and sends you the details.",
    benefits: [
      "Automated call answering",
      "Customer inquiry handling",
      "Lead capture",
      "Appointment requests",
      "Call summaries",
    ],
    cta: "See AI receptionists",
    bestFor: "Owners who miss calls because they are on a job, driving or closed.",
    features: [
      { name: "Automated call answering", detail: "Calls are picked up after hours, during jobs or whenever your line is busy. You choose when." },
      { name: "Customer inquiry handling", detail: "Answers common questions about services, hours and the areas you cover." },
      { name: "Appointment requests", detail: "Asks which time suits the caller and passes the request to you to confirm." },
      { name: "Lead capture", detail: "Collects name, number, address and what the customer needs." },
      { name: "Business-specific setup", detail: "Set up with your services, pricing rules and policies, and told what to leave to you." },
      { name: "Call summaries", detail: "A short written summary after each call, so you can decide who to ring back first." },
    ],
    pricing: {
      included: ["Setup with your services, hours and rules", "Automated call handling", "Lead capture", "Appointment requests for you to confirm", "Written call summaries"],
      first: "Setup and test calls with you",
      ongoing: "Call handling, summaries and adjustments",
      extras: "Phone and AI usage beyond the agreed allowance, extra lines and calendar or CRM connections",
      policies: ["receptionistUsage", "contractLength", "cancellation"],
    },
    page: {
      includedHeading: "What your receptionist handles",
      demoHeading: "Try a conversation",
      demoIntro: "Pick a type of business, then ask a question or request an appointment. You'll also see what the owner would receive.",
      demoNote: "This is a text simulation in your browser. It shows how conversations flow, but it can't take calls or book jobs. Your own receptionist is set up, connected to your phone line and tested with you before it answers a customer.",
      priceFactors: ["Monthly call volume and minutes", "Calendar, CRM or booking integrations", "Number of phone lines or locations", "Languages and call-routing rules"],
      faqs: [
        { question: "Will callers know they are speaking to an AI?", answer: "Yes. We set the receptionist up to say so at the start of the call. Rules on automated calls and recording differ by location, and we'll go through what applies to you during setup." },
        { question: "What happens when it can't answer something?", answer: "It takes a message or passes the call to you, based on rules you choose. It should never guess at a price or make a promise you haven't approved." },
        { question: "Can I keep my existing phone number?", answer: "In most cases, yes. The usual approach is to forward calls from your current number. We confirm this with your phone provider before setup." },
        { question: "Is usage unlimited?", answer: "No. Calls cost money to run, so your quote sets out what's included and what extra usage costs." },
      ],
    },
  },
];

export const customPackage = {
  title: "Custom package",
  body: "Need more than one service? Tell us what you're working toward and we'll put together a single plan and quote.",
};

export function getService(id: string): Service | undefined {
  return services.find((service) => service.id === id);
}

export const servicePath = (id: ServiceId) => `/services/${id}`;

export function formatPrice(price: Service["price"]): { amount: string; suffix: string } {
  return {
    amount: `$${price.amount.toLocaleString("en-US")}`,
    suffix: price.period === "month" ? "/month" : " one-time",
  };
}
