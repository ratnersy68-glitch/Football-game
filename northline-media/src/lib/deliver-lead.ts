import "server-only";
import { site } from "@/config/site";
import { describeLead, type Lead } from "@/lib/validation";

export type DeliveryResult = "sent" | "not_configured" | "failed";

const TIMEOUT_MS = 10_000;

/**
 * Sends a validated lead to the configured destination.
 * To use another provider, add a branch here that returns "sent" only after
 * the provider has accepted the message.
 */
export async function deliverLead(lead: Lead): Promise<DeliveryResult> {
  const { RESEND_API_KEY, LEAD_TO_EMAIL, LEAD_FROM_EMAIL, LEAD_WEBHOOK_URL, LEAD_WEBHOOK_SECRET } = process.env;

  if (RESEND_API_KEY && LEAD_TO_EMAIL && LEAD_FROM_EMAIL) {
    const subject =
      lead.type === "audit" ? `Free audit request: ${lead.business}` : `Website message from ${lead.name}`;
    return post("https://api.resend.com/emails", RESEND_API_KEY, {
      from: LEAD_FROM_EMAIL,
      to: [LEAD_TO_EMAIL],
      reply_to: lead.email,
      subject: subject.replace(/[\r\n]+/g, " "),
      text: `${describeLead(lead)}\n\nSent from the ${site.name} website.`,
    });
  }

  if (LEAD_WEBHOOK_URL?.startsWith("https://")) {
    return post(LEAD_WEBHOOK_URL, LEAD_WEBHOOK_SECRET, { ...lead, submittedAt: new Date().toISOString() });
  }

  return "not_configured";
}

async function post(url: string, token: string | undefined, body: unknown): Promise<DeliveryResult> {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (response.ok) return "sent";
    // Status only: never log customer details.
    console.error(`Lead delivery failed with status ${response.status}`);
  } catch (error) {
    console.error("Lead delivery failed:", error instanceof Error ? error.name : "unknown error");
  }
  return "failed";
}
