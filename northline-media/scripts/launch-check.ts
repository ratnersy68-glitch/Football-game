/** Lists what is undecided or unconnected. Run with: npm run launch-check */
import { existsSync } from "node:fs";
import { policyLabels, site, type PolicyKey } from "../src/config/site.ts";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");
const { env } = process;
const email = env.RESEND_API_KEY && (env.CONTACT_EMAIL || site.contact.email);

const checks: [string, boolean, "required" | "optional"][] = [
  ["Public site address (NEXT_PUBLIC_SITE_URL)", Boolean(env.NEXT_PUBLIC_SITE_URL?.startsWith("https://")), "required"],
  ["Form delivery (Resend or webhook)", Boolean(email || env.LEAD_WEBHOOK_URL?.startsWith("https://")), "required"],
  ["Sender on your own domain (LEAD_FROM_EMAIL)", Boolean(!env.RESEND_API_KEY || env.LEAD_FROM_EMAIL), "required"],
  ["Contact email or phone", Boolean(site.contact.email || site.contact.phone), "required"],
  ["Legal pages reviewed (legal.isDraft)", !site.legal.isDraft, "required"],
  ...(Object.keys(site.policies) as PolicyKey[]).map((key): [string, boolean, "required"] => [`Policy: ${policyLabels[key]}`, Boolean(site.policies[key]), "required"]),
  ["Founder introduction", Boolean(site.founder), "optional"],
  ["Social links", Object.values(site.social).some(Boolean), "optional"],
  ["Live website audits (PAGESPEED_API_KEY)", Boolean(env.PAGESPEED_API_KEY), "optional"],
  ["Analytics (NEXT_PUBLIC_ANALYTICS_ENDPOINT)", Boolean(env.NEXT_PUBLIC_ANALYTICS_ENDPOINT), "optional"],
];

for (const [label, done, need] of checks) console.log(`${done ? "set    " : need === "required" ? "MISSING" : "not set"}  ${label}`);
const missing = checks.filter(([, done, need]) => !done && need === "required").length;
console.log(missing ? `\n${missing} required items left before launch.` : "\nNothing required is missing. Send a test through each form before launch.");
console.log("This checks that settings exist. It does not test that they work.");
