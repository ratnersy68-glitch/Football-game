/**
 * Central business configuration. Changing the name here updates page copy,
 * metadata, structured data, legal drafts and social preview images.
 * Services and prices live in ./services.ts, questions in ./faq.ts and
 * example websites in ./concepts.ts.
 *
 * Anything set to null is undecided. Contact details, social links and the
 * founder section stay hidden while null. Policies show a visible
 * "to be confirmed" note. Run `npm run launch-check` to list what is left.
 */
type Founder = {
  name: string;
  role: string;
  /** One string per paragraph. */
  bio: string[];
  /** A real photo of the founder in /public, e.g. "/founder.jpg". */
  photo: string | null;
};

export const site = {
  name: "Northline Media",
  shortName: "Northline",
  heroEyebrow: "Digital marketing for local businesses",
  heroLines: ["More Calls.", "More Jobs.", "More Growth."],
  heroText:
    "Modern websites, better Google visibility and AI-powered receptionists built to help local businesses win more customers.",
  description:
    "Websites, local SEO and AI receptionists for landscapers, plumbers, electricians, roofers and other local service businesses.",

  logo: {
    /** Logo files in /public. Set both to null to show the name as text beside the mark. */
    horizontal: "/brand/logo-horizontal.svg" as string | null,
    stacked: "/brand/logo-stacked.svg" as string | null,
  },

  contact: {
    /** Shown on the site. Form submissions also go here unless CONTACT_EMAIL is set. */
    email: "northlinemedianova@gmail.com" as string | null,
    phone: null as string | null,
    serviceArea: null as string | null,
  },

  /** Used for the date and time in form emails, for example "America/Chicago". */
  timeZone: "America/New_York",

  /** Full profile addresses, for example "https://www.facebook.com/yourpage". */
  social: {
    facebook: null as string | null,
    instagram: null as string | null,
    linkedin: null as string | null,
    googleBusiness: null as string | null,
  },

  /** Fill this in to show the founder introduction on the About page. */
  founder: null as Founder | null,

  /** Decisions only the business can make. Write each as a full sentence. */
  policies: {
    websiteOwnership: null as string | null,
    hosting: null as string | null,
    contractLength: null as string | null,
    cancellation: null as string | null,
    auditTurnaround: null as string | null,
    receptionistUsage: null as string | null,
  },

  features: {
    stickyMobileCta: true,
    receptionistDemo: true,
    auditTool: true,
  },

  legal: {
    /** While true, legal pages show a review notice and stay out of search engines. */
    isDraft: true,
    entityName: "[Legal business name]",
    governingLaw: "[State or country]",
  },

  /** Hex copies of the CSS colours, for places CSS cannot reach (social images). */
  colors: { background: "#080808", accent: "#0085FF", text: "#FFFFFF", muted: "#B4B4B4" },
};

export type PolicyKey = keyof typeof site.policies;

export const policyLabels: Record<PolicyKey, string> = {
  websiteOwnership: "Who owns the finished website",
  hosting: "Hosting and maintenance options",
  contractLength: "Minimum term for monthly services",
  cancellation: "How to cancel, and the notice needed",
  auditTurnaround: "How soon audits are returned",
  receptionistUsage: "Included call minutes and overage rates",
};

export const mainNav = [
  { label: "Services", href: "/services" },
  { label: "Examples", href: "/examples" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const auditCta = {
  label: "Get My Free Audit",
  navLabel: "Get a Free Audit",
  href: "/free-audit",
} as const;

export const auditOffer = {
  title: "Find Out What's Holding Your Business Back",
  body: "We'll review your online presence and identify practical opportunities to help more customers discover and contact your business.",
  reassurance: "Free. No payment required. No obligation.",
  includes: [
    { title: "Website performance review", detail: "How quickly your pages open, especially on a phone." },
    { title: "Mobile usability review", detail: "Whether visitors can read, tap and call without a struggle." },
    { title: "Google Business Profile review", detail: "Whether your hours, services and photos are complete and correct." },
    { title: "Local competitor comparison", detail: "How your website and profile compare with others nearby." },
    { title: "Personalized recommendations", detail: "What we would fix first, and why it matters." },
  ],
} as const;

export const trades = [
  "Landscapers",
  "Plumbers",
  "Electricians",
  "Roofers",
  "HVAC",
  "Auto detailers",
  "Pressure washers",
] as const;

export const processSteps = [
  {
    title: "Free audit and consultation",
    body: "We look at your current website and Google presence, and ask how customers reach you today.",
  },
  {
    title: "Customized growth plan",
    body: "You get a written plan with scope, price and priorities. Nothing starts until you approve it.",
  },
  {
    title: "Implementation",
    body: "We build and set everything up, and you review the work before customers see it.",
  },
  {
    title: "Ongoing support and optimization",
    body: "Monthly services are reviewed and adjusted as we learn what your customers respond to.",
  },
] as const;
