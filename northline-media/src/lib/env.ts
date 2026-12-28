/** Deployment helpers. Safe to import from next.config.ts. */

/** Resolves the public origin: explicit setting, then Vercel, then local. */
export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");
  if (explicit) return explicit;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return vercel ? `https://${vercel}` : "http://localhost:3000";
}

/**
 * Search engines may index only the finished site: a public address has been
 * set, and this is not a Vercel preview or development deployment.
 */
export function isIndexable(): boolean {
  const hasAddress = /^https:\/\//.test(process.env.NEXT_PUBLIC_SITE_URL?.trim() ?? "");
  const environment = process.env.VERCEL_ENV;
  return hasAddress && (!environment || environment === "production");
}

/** Origin of the optional analytics endpoint, or null when analytics is off. */
export function analyticsOrigin(): string | null {
  try {
    const url = new URL(process.env.NEXT_PUBLIC_ANALYTICS_ENDPOINT ?? "");
    return url.protocol === "https:" ? url.origin : null;
  } catch {
    return null;
  }
}
