import { deliverLead } from "@/lib/deliver-lead";
import { clientIp, isRateLimited, isSameOrigin, readJson } from "@/lib/request-guard";
import { parseLead, validateLead } from "@/lib/validation";

const MAX_BYTES = 20_000;
const MIN_FILL_MS = 2_000;

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return reply(403, "forbidden");

  const body = await readJson(request, MAX_BYTES);
  const lead = parseLead(body);
  if (!lead) return reply(400, "invalid_request");

  // Spam checks. These say so openly, so a real person is never told a blocked message was sent.
  const { companyFax, elapsedMs } = body as { companyFax?: unknown; elapsedMs?: unknown };
  if (companyFax || typeof elapsedMs !== "number" || elapsedMs < MIN_FILL_MS) return reply(422, "spam_check");

  const errors = validateLead(lead);
  if (Object.keys(errors).length > 0) return Response.json({ status: "invalid", errors }, { status: 400 });

  // Per visitor, then overall, so a flood can't use up the email allowance.
  if (isRateLimited(`lead:${clientIp(request)}`, 5, 10 * 60_000) || isRateLimited("lead:all", 60, 60 * 60_000)) return reply(429, "rate_limited");

  const result = await deliverLead(lead);
  if (result === "sent") return reply(200, "sent");
  if (result === "not_configured") return reply(503, "not_configured");
  return reply(502, "failed");
}

function reply(status: number, code: string) {
  return Response.json({ status: code }, { status, headers: { "Cache-Control": "no-store" } });
}
