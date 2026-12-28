/** Shapes and data for the website audit demo. Used by the API route and the UI. */
export type AuditCategory = { id: string; label: string; score: number; note: string };
export type AuditReport = {
  mode: "sample" | "live";
  url: string;
  categories: AuditCategory[];
  improvements: { title: string; detail: string }[];
};

/** Fixed example content. It never varies by URL, because no site is measured. */
export function sampleReport(url: string): AuditReport {
  return {
    mode: "sample",
    url,
    categories: [
      { id: "performance", label: "Performance", score: 58, note: "Large images delay the first view of the page." },
      { id: "mobile", label: "Mobile usability", score: 71, note: "Some buttons sit too close together to tap." },
      { id: "seo", label: "Search optimization", score: 64, note: "Several pages share the same title." },
      { id: "accessibility", label: "Accessibility", score: 82, note: "Form fields are missing labels." },
    ],
    improvements: [
      { title: "Compress and resize the homepage images", detail: "The largest image is sent at full camera size to every phone." },
      { title: "Write a unique title for each service page", detail: "Search results can't tell the pages apart today." },
      { title: "Add tap-to-call to the mobile header", detail: "Visitors currently scroll to the footer to find the number." },
      { title: "Label every field in the quote form", detail: "Screen reader users can't tell what to enter." },
    ],
  };
}

const LIVE_CATEGORIES = [
  { key: "performance", label: "Performance (mobile)", note: "Google's lab score for loading on a phone." },
  { key: "best-practices", label: "Best practices", note: "Security and modern web standards." },
  { key: "seo", label: "Search optimization", note: "Basic checks that help search engines read the page." },
  { key: "accessibility", label: "Accessibility", note: "Automated checks only. Manual review finds more." },
];

type Json = Record<string, unknown>;
const isObject = (value: unknown): value is Json => typeof value === "object" && value !== null;

/** Maps a PageSpeed Insights v5 response. Returns null if no scores are present. */
export function mapPageSpeed(url: string, data: unknown): AuditReport | null {
  const lighthouse = isObject(data) && isObject(data.lighthouseResult) ? data.lighthouseResult : null;
  if (!lighthouse || !isObject(lighthouse.categories)) return null;
  const found = lighthouse.categories;

  const categories = LIVE_CATEGORIES.flatMap(({ key, label, note }) => {
    const category = found[key];
    return isObject(category) && typeof category.score === "number"
      ? [{ id: key, label, note, score: Math.round(category.score * 100) }]
      : [];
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
