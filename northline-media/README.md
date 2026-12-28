# Northline Media website

Marketing site for Northline Media: website development, local SEO and AI receptionists for local service businesses.

Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

## Run it locally

Needs Node.js 22 or newer.

```bash
cd northline-media
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run check` | Lint, type check, tests and production build, in that order |
| `npm run build` then `npm start` | Run the production version locally |
| `npm run launch-check` | List what is still undecided or unconnected |
| `npm run e2e` | Browser checks against the running site: every page at eight widths, all demos, forms, keyboard, errors |
| `npm run capture-concepts` | Retake the concept site previews after changing a concept |

The last two need Playwright, which is not a project dependency. Run `npm install --no-save playwright axe-core` and `npx playwright install chromium` first. Set `BASE_URL` if the site is not on port 3000.

## Change the brand, prices or content

| To change | Edit |
| --- | --- |
| Business name, headline, contact details, social links, navigation, audit offer | `src/config/site.ts` |
| Business policies (ownership, contracts, cancellation and so on) | `policies` in `site.ts` |
| Founder introduction | `founder` in `site.ts` |
| Turning demos or the mobile audit button off | `features` in `site.ts` |
| Services, starting prices, what is included, service page copy | `src/config/services.ts` |
| Homepage and pricing FAQs | `src/config/faq.ts` |
| Concept site names and descriptions | `src/config/concepts.ts` |
| Colours and type sizes | `src/app/globals.css` (and `colors` in `site.ts`, used for social images) |
| Logo files | `public/brand/` |
| Browser icons | `src/app/icon.svg`, `apple-icon.png`, `favicon.ico` |

**Renaming the business:** change `name` in `site.ts`, then replace the logo files, or set `logo.horizontal` and `logo.stacked` to `null` to show the new name as text beside the mark. The mark itself is in `src/components/brand/logo-paths.ts`.

**Policies:** any policy left as `null` shows on the site as a dashed "To be confirmed" note and is left out of search data. Write the policy text to replace it.

**Founder:** the introduction appears on the About page once `founder` is filled in. Until then the section is hidden.

## Integration checklist

| Integration | Status | To turn on |
| --- | --- | --- |
| Form delivery (Resend) | Both forms tested; Resend accepted the emails using its test sender | `RESEND_API_KEY`, then `LEAD_FROM_EMAIL` on your own domain before launch |
| Form delivery (webhook) | Built, tested only against simulated responses | `LEAD_WEBHOOK_URL` |
| Live website audit | Built, tested only against simulated responses | `PAGESPEED_API_KEY` |
| Analytics | Built, off | `NEXT_PUBLIC_ANALYTICS_ENDPOINT` |
| AI receptionist (Vapi) | Simulation only, connection point ready | See "Connect Vapi" |

Treat each one as unproven until you have tested it with your own account.

## Connect the forms

Both forms post to `src/app/api/lead/route.ts`. **Until you connect a destination, the forms tell visitors plainly that nothing was sent.** Copy `.env.example` to `.env.local` and choose one option:

**Option A: email with Resend**

1. Create a Resend account and an API key with sending access only.
2. Set `RESEND_API_KEY` and `CONTACT_EMAIL`, the inbox that receives submissions. Without `CONTACT_EMAIL`, they go to `contact.email` in `site.ts`.
3. Restart the server and submit a test through each form. Replying to the email replies to the customer.
4. Before launch, verify your own domain in Resend and set `LEAD_FROM_EMAIL` to an address on it. Until then the site uses Resend's test sender, which only delivers to the email address of the Resend account itself. A Gmail address cannot be the sender.

Visitors see a success message only when Resend returns a message ID, which means it accepted the email. Bounces after that appear in the Resend dashboard. Set `timeZone` in `site.ts` to choose the time zone used in the emails.

**Option B: webhook (CRM, Zapier, Make)**

Set `LEAD_WEBHOOK_URL` to an https address. Each lead arrives as JSON. If you set `LEAD_WEBHOOK_SECRET`, it is sent as a bearer token.

For a different email provider, add a branch in `src/lib/deliver-lead.ts`.

**Spam protection:** a hidden trap field, a minimum fill time, a same-origin check, a size limit and a limit of 5 requests per address every 10 minutes and 60 an hour overall. The limits are held in memory per server instance. If spam becomes a problem, add a Vercel Firewall rate-limit rule for `/api/lead`, or a CAPTCHA.

## Turn on live website audits

Without a key, the audit tool shows a fixed report labelled as an illustrative sample. To measure real sites, create a PageSpeed Insights API key in Google Cloud Console and set `PAGESPEED_API_KEY`. The integration is in `src/lib/pagespeed.ts`.

The server never opens a visitor's address itself. It checks the address, rejects private and internal ones, and passes it to Google. If a live scan fails or Google is busy, visitors see an error and never sample numbers in its place.

## Turn on analytics

Set `NEXT_PUBLIC_ANALYTICS_ENDPOINT` to an https address that accepts JSON by POST, then rebuild. Events are listed in `src/lib/analytics.ts`: audit button clicks, service and pricing views, portfolio use, and form starts, successes and errors. No form contents, cookies or visitor IDs are sent, and Do Not Track is respected. Update the privacy policy first.

## Connect Vapi

The chat uses the `ReceptionistProvider` interface in `src/lib/receptionist/provider.ts`. To connect a real assistant:

1. Add a server route that calls Vapi with a private key held in an environment variable. Never put that key in browser code.
2. Write a provider with `simulated: false` whose `reply` calls your route, and pass it to `<ReceptionistDemo provider={...} />`. This hides the simulation labels, so do it only when the assistant is real.
3. Allow any new browser connection in the security policy in `next.config.ts`.

## Deploy to Vercel

1. Import the repository and set **Root Directory** to `northline-media`.
2. Add the environment variables you need, including `NEXT_PUBLIC_SITE_URL` (for example `https://yourdomain.com`).
3. Deploy, then send a test through each form.

`NEXT_PUBLIC_SITE_URL` is read at build time, so redeploy after changing it.

**Search engines:** every page asks not to be listed unless `NEXT_PUBLIC_SITE_URL` is an https address and, on Vercel, the deployment is production. Previews and local copies stay out of search results.

## Before you publish

- [ ] Have a lawyer review `/privacy` and `/terms` and fill in every item in [brackets]. Then set `legal.isDraft` to `false` in `site.ts`, which removes the notice and lets search engines list both pages.
- [ ] Add real contact details in `site.ts`. Empty ones stay hidden.
- [ ] Connect and test the forms.
- [ ] Confirm that the service descriptions and FAQs match what you will deliver.
- [ ] Decide each policy in `site.ts`.
- [ ] Set `NEXT_PUBLIC_SITE_URL`.
- [ ] Run `npm run launch-check`.

## Demonstrations and concept sites

Every business shown is fictional and labelled. The four concept sites live in `src/app/(concepts)/examples/`, each with its own stylesheet, fonts and original illustrations. They are kept out of search results, and their forms say that nothing is sent. The receptionist is a script that runs in the browser and saves nothing.

## Fonts

Geist, Archivo Expanded and the concept fonts are self-hosted under the SIL Open Font License. See `src/fonts/concepts/LICENSES.txt`.
