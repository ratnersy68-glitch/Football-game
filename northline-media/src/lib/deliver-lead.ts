import "server-only";
import { site } from "@/config/site";
import { describeLead, type Lead } from "@/lib/validation";

export type DeliveryResult = "sent" | "not_configured" | "failed";

const TIMEOUT_MS = 10_000;
/** Resend's shared sender. It only delivers to the Resend account's own address. */
const RESEND_TEST_SENDER = "onboarding@resend.dev";

/** Resend confirms an accepted email by returning its id. */
async function hasMessageId(response: Response): Promise<boolean> {
  const data = (await response.json()) as { id?: unknown } | null;
  return typeof data?.id === "string" && data.id !== "";
}

/**
 * Sends a validated lead to the configured destination.
 * To use another provider, add a branch here that returns "sent" only after
 * the provider has accepted the message.
 */
export async function deliverLead(lead: Lead): Promise<DeliveryResult> {
  const { RESEND_API_KEY, LEAD_WEBHOOK_URL, LEAD_WEBHOOK_SECRET } = process.env;
  const to = process.env.CONTACT_EMAIL || site.contact.email;
  const from = process.env.LEAD_FROM_EMAIL || `${site.name} <${RESEND_TEST_SENDER}>`;
  const submittedAt = new Date();

  if (RESEND_API_KEY && to) {
    const subject =
      lead.type === "audit" ? `Free audit request: ${lead.business}` : `Website message from ${lead.name}`;
    return post("https://api.resend.com/emails", RESEND_API_KEY, {
      from,
      to: [to],
      reply_to: lead.email,
      subject: subject.replace(/[\r\n]+/g, " "),
      text: `${describeLead(lead, submittedAt)}\n\nSent from the ${site.name} website. Reply to this email to answer the customer.`,
    }, hasMessageId);
  }

  if (LEAD_WEBHOOK_URL?.startsWith("https://")) {
    return post(LEAD_WEBHOOK_URL, LEAD_WEBHOOK_SECRET, { ...lead, submittedAt: submittedAt.toISOString() });
  }

  return "not_configured";
}

async function post(url: string, token: string | undefined, body: unknown, isAccepted?: (response: Response) => Promise<boolean>): Promise<DeliveryResult> {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (response.ok && (!isAccepted || (await isAccepted(response)))) return "sent";
    // Status only: never log customer details or keys.
    console.error(`Lead delivery failed with status ${response.status}`);
  } catch (error) {
    console.error("Lead delivery failed:", error instanceof Error ? error.name : "unknown error");
  }
  return "failed";
}
