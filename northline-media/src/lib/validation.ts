/** Validation shared by the browser forms and the API routes. */
import { services } from "@/config/services";
import { site } from "@/config/site";

export const LIMITS = { name: 100, business: 150, email: 254, url: 500, message: 3000 } as const;

const serviceNames = new Map<string, string>(services.map((service) => [service.id, service.name]));
export const serviceName = (id: string) => serviceNames.get(id) ?? id;

export type AuditLead = {
  type: "audit";
  name: string;
  business: string;
  email: string;
  /** Optional. Empty when the business has no website yet. */
  website: string;
  /** Services the visitor was looking at, carried over from the link they followed. */
  services: string[];
};

/** Business and website are optional on the contact form. */
export type ContactLead = { type: "contact"; name: string; business: string; email: string; website: string; message: string };
export type Lead = AuditLead | ContactLead;
export type FieldErrors = Partial<Record<string, string>>;

const EMAIL = /^[^\s@<>",;:\\()[\]]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i;

/** Accepts "example.com" or a full URL. Returns a normalized URL, or null. */
export function normalizeUrl(input: string): string | null {
  const raw = input.trim();
  if (!raw || raw.length > LIMITS.url || /\s/.test(raw)) return null;
  const hasScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(raw);
  try {
    const url = new URL(hasScheme ? raw : `https://${raw}`);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    if (url.username || url.password || url.port) return null;
    // A public hostname: at least one dot and an alphabetic top-level domain.
    if (!/^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+([a-z]{2,}|xn--[a-z0-9-]+)$/i.test(url.hostname)) return null;
    if (/\.(local|localhost|internal)$/i.test(url.hostname)) return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function validateLead(lead: Lead): FieldErrors {
  const errors: FieldErrors = {};
  if (!lead.name) errors.name = "Enter your full name.";
  else if (lead.name.length > LIMITS.name) errors.name = `Keep your name under ${LIMITS.name} characters.`;

  if (!lead.email) errors.email = lead.type === "audit" ? "Enter your business email." : "Enter your email address.";
  else if (lead.email.length > LIMITS.email || !EMAIL.test(lead.email)) errors.email = "Enter an email address like name@example.com.";

  if (lead.type === "audit" && !lead.business) errors.business = "Enter your business name.";
  else if (lead.business.length > LIMITS.business) errors.business = `Keep the business name under ${LIMITS.business} characters.`;

  if (lead.website && !normalizeUrl(lead.website)) errors.website = "Enter a web address like example.com, or leave this blank.";

  if (lead.type === "contact") {
    if (lead.message.length < 10) errors.message = "Write a short message of at least 10 characters.";
    else if (lead.message.length > LIMITS.message) errors.message = `Keep your message under ${LIMITS.message} characters.`;
  }
  return errors;
}

/** Turns untrusted JSON into a trimmed, typed lead. Returns null if it is not one. */
export function parseLead(input: unknown): Lead | null {
  if (typeof input !== "object" || input === null) return null;
  const data = input as Record<string, unknown>;
  const text = (key: string) => (typeof data[key] === "string" ? (data[key] as string).trim() : "");
  // Single-line fields can't contain line breaks, so nobody can fake extra lines in the email.
  const line = (key: string) => text(key).replace(/\s+/g, " ");
  const person = { name: line("name"), business: line("business"), email: line("email"), website: line("website") };

  if (data.type === "contact") {
    return { type: "contact", ...person, message: text("message") };
  }
  if (data.type === "audit") {
    const chosen = Array.isArray(data.services) ? data.services : [];
    return {
      type: "audit",
      ...person,
      services: [...new Set(chosen.filter((s): s is string => typeof s === "string" && serviceNames.has(s)))],
    };
  }
  return null;
}

/** The email body, and what "Copy my answers" copies. The time is added when a lead is sent. */
export function describeLead(lead: Lead, submittedAt?: Date): string {
  const lines = [
    `Customer name: ${lead.name}`,
    `Business name: ${lead.business || "Not given"}`,
    `Customer email: ${lead.email}`,
    `Website: ${lead.website ? (normalizeUrl(lead.website) ?? lead.website) : "Not given"}`,
  ];
  if (submittedAt) {
    const when = new Intl.DateTimeFormat("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short", timeZone: site.timeZone }).format(submittedAt);
    lines.push(`Submitted: ${when}`);
  }
  if (lead.type === "audit" && lead.services.length > 0) lines.push(`Was looking at: ${lead.services.map(serviceName).join(", ")}`);
  if (lead.type === "contact") lines.push("", "Additional information:", lead.message);
  return lines.join("\n");
}
