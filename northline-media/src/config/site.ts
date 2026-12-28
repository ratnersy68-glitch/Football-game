/**
 * Central brand configuration. Changing the name here updates page copy,
 * metadata, structured data, legal drafts and social preview images.
 * Colours live in src/app/globals.css. Services and prices live in ./services.ts.
 */
export const site = {
  name: "Northline Media",
  shortName: "Northline",
  tagline: "Your Business. Built to Grow.",
  description:
    "Websites, local SEO and AI receptionists for landscapers, plumbers, electricians, roofers and other local service businesses.",

  logo: {
    /** Logo files in /public. Set both to null to show the name as text beside the mark. */
    horizontal: "/brand/logo-horizontal.svg" as string | null,
    stacked: "/brand/logo-stacked.svg" as string | null,
  },

  /** Shown on the contact page, footer and legal drafts only when filled in. */
  contact: {
    email: null as string | null,
    phone: null as string | null,
    serviceArea: null as string | null,
  },

  legal: {
    /** While true, legal pages show a review notice and stay out of search engines. */
    isDraft: true,
    entityName: "[Legal business name]",
    governingLaw: "[State or country]",
  },

  /** Hex copies of the CSS colours, for places CSS cannot reach (social images). */
  colors: { background: "#080808", accent: "#0085FF", text: "#FFFFFF", muted: "#A1A1AA" },
} as const;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const auditCta = { label: "Get a Free Audit", href: "/free-audit" } as const;

export const trades = [
  "Landscapers",
  "Plumbers",
  "Electricians",
  "Roofers",
  "Auto detailers",
  "HVAC companies",
] as const;

export const processSteps = [
  {
    title: "Free consultation",
    body: "We look at your current website and search presence, and ask how customers reach you today.",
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

/** Resolves the public origin: explicit setting, then Vercel, then local. */
export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");
  if (explicit) return explicit;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return vercel ? `https://${vercel}` : "http://localhost:3000";
}
