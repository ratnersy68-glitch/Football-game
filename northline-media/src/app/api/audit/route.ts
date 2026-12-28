import { sampleReport } from "@/lib/audit";
import { scanWithPageSpeed } from "@/lib/pagespeed";
import { clientIp, isRateLimited, isSameOrigin, readJson } from "@/lib/request-guard";
import { normalizeUrl } from "@/lib/validation";

// PageSpeed Insights can take most of a minute on slow sites.
export const maxDuration = 60;

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return failure(403, "This request was refused.");
  const body = (await readJson(request, 2_000)) as { url?: unknown } | null;
  const url = typeof body?.url === "string" ? normalizeUrl(body.url) : null;
  if (!url) return failure(400, "Enter a web address like example.com.");

  if (!process.env.PAGESPEED_API_KEY) return Response.json(sampleReport(url));
  if (isRateLimited(`audit:${clientIp(request)}`, 6, 10 * 60_000))
    return failure(429, "You've run several audits already. Try again in ten minutes.");

  const result = await scanWithPageSpeed(url);
  if (result.status === "ok") return Response.json(result.report);
  // Never swap in sample numbers here: a failed scan must look like a failed scan.
  if (result.status === "rate_limited") return failure(429, "Google's scanner is busy right now. Try again later.");
  return failure(502, "Google couldn't scan that page. Check that the address is right and the site is live, then try again.");
}

function failure(status: number, message: string) {
  return Response.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}
