import "server-only";
import { mapPageSpeed, type AuditReport } from "@/lib/audit";

export type ScanResult = { status: "ok"; report: AuditReport } | { status: "disabled" | "rate_limited" | "failed" };

const ENDPOINT = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed";

/**
 * Asks Google to scan a page. The visitor's address is passed to Google as a
 * parameter and this server never requests it, so it can't be used to reach
 * private or internal addresses. Keep it that way: any code that fetches a
 * visitor's URL directly must resolve and check the IP address first.
 */
export async function scanWithPageSpeed(url: string): Promise<ScanResult> {
  const key = process.env.PAGESPEED_API_KEY;
  if (!key) return { status: "disabled" };

  const endpoint = new URL(ENDPOINT);
  endpoint.searchParams.set("url", url);
  endpoint.searchParams.set("strategy", "mobile");
  for (const category of ["performance", "accessibility", "best-practices", "seo"]) endpoint.searchParams.append("category", category);

  try {
    const response = await fetch(endpoint, {
      headers: { "X-Goog-Api-Key": key },
      signal: AbortSignal.timeout(55_000),
      cache: "no-store",
    });
    if (response.status === 429) return { status: "rate_limited" };
    const report = response.ok ? mapPageSpeed(url, await response.json()) : null;
    if (report) return { status: "ok", report };
    console.error(`PageSpeed request failed with status ${response.status}`);
  } catch (error) {
    console.error("PageSpeed request failed:", error instanceof Error ? error.name : "unknown error");
  }
  return { status: "failed" };
}
