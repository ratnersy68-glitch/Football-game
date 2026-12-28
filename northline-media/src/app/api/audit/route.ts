import { mapPageSpeed, sampleReport } from "@/lib/audit";
import { clientIp, isRateLimited, isSameOrigin, readJson } from "@/lib/request-guard";
import { normalizeUrl } from "@/lib/validation";

// PageSpeed Insights can take most of a minute on slow sites.
export const maxDuration = 60;

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return failure(403, "This request was refused.");
  const body = (await readJson(request, 2_000)) as { url?: unknown } | null;
  const url = typeof body?.url === "string" ? normalizeUrl(body.url) : null;
  if (!url) return failure(400, "Enter a web address like example.com.");

  const key = process.env.PAGESPEED_API_KEY;
  if (!key) return Response.json(sampleReport(url));

  if (isRateLimited(`audit:${clientIp(request)}`, 6, 10 * 60_000))
    return failure(429, "You have run several audits already. Try again in ten minutes.");

  const endpoint = new URL("https://www.googleapis.com/pagespeedonline/v5/runPagespeed");
  endpoint.searchParams.set("url", url);
  endpoint.searchParams.set("strategy", "mobile");
  for (const category of ["performance", "accessibility", "best-practices", "seo"])
    endpoint.searchParams.append("category", category);

  try {
    // The visitor's URL goes to Google as a parameter. This server never requests it directly.
    const response = await fetch(endpoint, {
      headers: { "X-Goog-Api-Key": key },
      signal: AbortSignal.timeout(55_000),
      cache: "no-store",
    });
    const report = response.ok ? mapPageSpeed(url, await response.json()) : null;
    if (report) return Response.json(report);
    console.error(`PageSpeed request failed with status ${response.status}`);
  } catch (error) {
    console.error("PageSpeed request failed:", error instanceof Error ? error.name : "unknown error");
  }
  // Never swap in sample numbers here: a failed scan must look like a failed scan.
  return failure(502, "Google couldn't scan that page. Check the address is live and public, then try again.");
}

function failure(status: number, message: string) {
  return Response.json({ error: message }, { status });
}
