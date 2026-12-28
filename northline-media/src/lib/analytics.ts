/**
 * Privacy-conscious analytics. Off until NEXT_PUBLIC_ANALYTICS_ENDPOINT is set.
 * Sets no cookies or identifiers, and respects Do Not Track and Global Privacy
 * Control. Events carry only the fixed values below: never pass anything a
 * visitor typed.
 */
export type AnalyticsEvent =
  | { name: "audit_cta_click"; from: string }
  | { name: "service_view"; service: string }
  | { name: "pricing_view" }
  | { name: "portfolio_interaction"; concept: string; action: "select" | "device" | "open" }
  | { name: "form_start"; form: "audit" | "contact" }
  | { name: "form_success"; form: "audit" | "contact" }
  | { name: "form_error"; form: "audit" | "contact"; reason: "invalid" | "not_configured" | "spam_check" | "rate_limited" | "failed" };

const endpoint = process.env.NEXT_PUBLIC_ANALYTICS_ENDPOINT;

export function track(event: AnalyticsEvent): void {
  if (!endpoint?.startsWith("https://") || typeof navigator === "undefined") return;
  const { doNotTrack, globalPrivacyControl } = navigator as Navigator & { globalPrivacyControl?: boolean };
  if (doNotTrack === "1" || globalPrivacyControl) return;
  // The path never includes the query string, which can hold a website address.
  const body = JSON.stringify({ ...event, path: window.location.pathname });
  try {
    void fetch(endpoint, { method: "POST", body, keepalive: true, credentials: "omit", referrerPolicy: "no-referrer", headers: { "Content-Type": "text/plain" } }).catch(() => {});
  } catch {
    // Analytics must never interrupt the visitor.
  }
}
