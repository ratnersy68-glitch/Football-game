export type ServiceId = "website-development" | "local-seo" | "ai-receptionist";

export type Service = {
  id: ServiceId;
  name: string;
  /** Plural or marketing form used in headings and cards. */
  title: string;
  price: { amount: number; period: "one-time" | "month" };
  summary: string;
  bestFor: string;
  features: { name: string; detail: string }[];
  page: {
    headline: string;
    intro: string;
    includedHeading: string;
    demoHeading: string;
    demoIntro: string;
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
    summary: "A custom website that explains what you do and makes it easy to get in touch.",
    bestFor: "Businesses with no website, or one that no longer represents their work.",
    features: [
      { name: "Custom website design", detail: "Designed around your services, your area and your photos. We don't drop your logo into a stock template." },
      { name: "Mobile optimization", detail: "Laid out for phones first, with tap-to-call and text that reads without zooming." },
      { name: "Fast loading speeds", detail: "Compressed images and lean code, so pages open quickly on a mobile connection." },
      { name: "Contact and inquiry forms", detail: "Short forms that send the details you need to quote a job straight to your inbox." },
      { name: "Basic technical SEO", detail: "Page titles, descriptions, a sitemap and structured data, so search engines can read the site." },
      { name: "Clear calls to action", detail: "Every page gives visitors an obvious next step: call, book or request a quote." },
    ],
    page: {
      headline: "A website that earns the call",
      intro: "Most customers look you up before they pick up the phone. We build a site that loads fast, looks like the quality of your work and makes contacting you simple.",
      includedHeading: "What goes into every website",
      demoHeading: "See the difference a rebuild makes",
      demoIntro: "Drag the handle to compare. Both versions belong to a fictional landscaping company we made up for this demonstration.",
      priceFactors: ["Number of pages", "Copywriting and photography", "Online booking, payments or other integrations", "Moving content from an existing site"],
      faqs: [
        { question: "What does the starting price cover?", answer: "It covers a small site with the essentials listed above. After the consultation you get a written quote for your exact scope, before any work begins." },
        { question: "Do I need to have text and photos ready?", answer: "It helps, but it isn't required. We can work from a conversation about your business. Photos of your real work are always better than stock images, so we'll suggest what to shoot." },
        { question: "What costs are separate?", answer: "Your domain name and any paid third-party tools are billed by their providers. We list them in your quote so you know the full cost up front." },
      ],
    },
  },
  {
    id: "local-seo",
    name: "Local SEO",
    title: "Local SEO",
    price: { amount: 199, period: "month" },
    summary: "Ongoing work to help nearby customers find you on Google Search and Maps.",
    bestFor: "Businesses with a website that isn't showing up for the services they offer.",
    features: [
      { name: "Google Business Profile optimization", detail: "Accurate categories, services, hours and photos on the profile customers see in Maps." },
      { name: "Keyword research", detail: "The phrases people in your area use when they need the work you do." },
      { name: "On-page SEO", detail: "Better titles, headings and copy on the service and location pages that matter." },
      { name: "Local directory consistency", detail: "The same name, address and phone number everywhere your business is listed." },
      { name: "Competitor analysis", detail: "Who appears above you for key searches, and what their pages and profiles do well." },
      { name: "Monthly reporting", detail: "A plain-language report on what we changed, what moved and what comes next." },
    ],
    page: {
      headline: "Be easier to find, close to home",
      intro: "When someone nearby searches for your service, your profile and your pages should answer them. We handle the steady monthly work that makes that more likely.",
      includedHeading: "What we work on each month",
      demoHeading: "See what an audit looks at",
      demoIntro: "Enter a website address to see how we lay out findings and next steps.",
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
    summary: "An automated receptionist that answers calls when you can't and takes down the details.",
    bestFor: "Owners who miss calls because they are on a job, driving or closed.",
    features: [
      { name: "Automated call answering", detail: "Calls are picked up after hours, during jobs or whenever your line is busy. You choose when." },
      { name: "Customer inquiry handling", detail: "Answers common questions about services, hours and the areas you cover." },
      { name: "Appointment scheduling", detail: "Offers times that suit your calendar, or takes a request for you to confirm." },
      { name: "Lead capture", detail: "Collects name, number, address and what the customer needs." },
      { name: "Business-specific knowledge", detail: "Set up with your services, pricing rules and policies, and told what to leave to you." },
      { name: "Call summaries", detail: "A short written summary after each call, so you can decide who to ring back first." },
    ],
    page: {
      headline: "Answer the call while you're on the job",
      intro: "A missed call often goes to the next company on the list. An AI receptionist picks up, answers the simple questions and hands you a clear summary.",
      includedHeading: "What your receptionist handles",
      demoHeading: "Try a conversation",
      demoIntro: "Ask a question or request an appointment. You'll also see what the business owner would receive.",
      priceFactors: ["Monthly call volume and minutes", "Calendar, CRM or booking integrations", "Number of phone lines or locations", "Languages and call-routing rules"],
      faqs: [
        { question: "Will callers know they are speaking to an AI?", answer: "Yes. We set the receptionist up to say so at the start of the call. Rules on automated calls and recording differ by location, and we'll go through what applies to you during setup." },
        { question: "What happens when it can't answer something?", answer: "It takes a message or passes the call to you, based on rules you choose. It should never guess at a price or make a promise you haven't approved." },
        { question: "Can I keep my existing phone number?", answer: "In most cases, yes. The usual approach is to forward calls from your current number. We confirm this with your phone provider before setup." },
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
