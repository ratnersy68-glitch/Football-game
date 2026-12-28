/** Shapes and data for the website audit tool. Used by the API route and the UI. */
export type AuditCategory = { id: string; label: string; meaning: string; finding: string; score: number };
export type AuditReport = {
  mode: "sample" | "live";
  url: string;
  categories: AuditCategory[];
  improvements: { title: string; detail: string }[];
};

export const sampleLabel = "Illustrative sample report — not a live analysis of your website.";

/** Fixed example content. It never varies by URL, because no site is measured. */
export function sampleReport(url = ""): AuditReport {
  return {
    mode: "sample",
    url,
    categories: [
      { id: "performance", label: "Website performance", meaning: "How fast your pages open", finding: "Large photos make the homepage slow to appear.", score: 58 },
      { id: "mobile", label: "Mobile experience", meaning: "How easy the site is to use on a phone", finding: "The phone number can't be tapped to call.", score: 47 },
      { id: "visibility", label: "Google search visibility", meaning: "How well Google understands what you do and where", finding: "Several pages share the same title.", score: 64 },
      { id: "accessibility", label: "Accessibility", meaning: "Whether everyone can use your site, including people with poor eyesight", finding: "Some text is too pale to read comfortably.", score: 82 },
      { id: "inquiries", label: "Customer inquiry opportunities", meaning: "How easy it is to call or ask for a quote", finding: "The quote form is three clicks from the homepage.", score: 39 },
    ],
    improvements: [
      { title: "Put a tap-to-call button at the top of every page", detail: "Someone with an urgent problem shouldn't have to hunt for your number." },
      { title: "Add a short quote form to the homepage", detail: "Fewer steps mean fewer people giving up." },
      { title: "Shrink the homepage photos", detail: "The page will open sooner on a phone, with no visible difference." },
    ],
  };
}

const LIVE_CATEGORIES = [
  { key: "performance", label: "Website performance", meaning: "How fast your page opens on a phone", low: "The page is slow to appear.", high: "The page opens quickly." },
  { key: "seo", label: "Google search basics", meaning: "Whether Google can read and list the page", low: "Google may struggle to read parts of the page.", high: "Google can read the page." },
  { key: "accessibility", label: "Accessibility", meaning: "Whether everyone can use your site", low: "Some visitors may struggle to use the page.", high: "The automated checks found few barriers." },
  { key: "best-practices", label: "Security and reliability", meaning: "Whether the site follows modern web standards", low: "Some parts of the site are out of date or unsafe.", high: "The site follows modern standards." },
];

type Json = Record<string, unknown>;
const isObject = (value: unknown): value is Json => typeof value === "object" && value !== null;

/** Maps a PageSpeed Insights v5 response. Returns null if no scores are present. */
export function mapPageSpeed(url: string, data: unknown): AuditReport | null {
  const lighthouse = isObject(data) && isObject(data.lighthouseResult) ? data.lighthouseResult : null;
  if (!lighthouse || !isObject(lighthouse.categories)) return null;
  const found = lighthouse.categories;

  const categories = LIVE_CATEGORIES.flatMap(({ key, label, meaning, low, high }) => {
    const category = found[key];
    if (!isObject(category) || typeof category.score !== "number") return [];
    const score = Math.round(category.score * 100);
    return [{ id: key, label, meaning, score, finding: score >= 90 ? high : low }];
  });
  if (categories.length === 0) return null;

  const audits = isObject(lighthouse.audits) ? Object.values(lighthouse.audits).filter(isObject) : [];
  const improvements = audits
    .filter((audit) => typeof audit.score === "number" && audit.score < 0.9 && typeof audit.title === "string")
    .sort((a, b) => (a.score as number) - (b.score as number))
    .slice(0, 5)
    .map((audit) => ({
      title: String(audit.title).replace(/`/g, ""),
      detail:
        typeof audit.displayValue === "string" && audit.displayValue
          ? audit.displayValue
          : String(audit.description ?? "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/`/g, "").split(". ")[0],
    }));
  return { mode: "live", url, categories, improvements };
}
