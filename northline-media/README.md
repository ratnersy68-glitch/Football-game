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

## Change the brand, prices or content

| To change | Edit |
| --- | --- |
| Business name, tagline, contact details, navigation, process steps | `src/config/site.ts` |
| Services, starting prices, service page copy and FAQs | `src/config/services.ts` |
| Colours and type sizes | `src/app/globals.css` (and `colors` in `site.ts`, used for social images) |
| Logo files | `public/brand/` |
| Browser icons | `src/app/icon.svg`, `apple-icon.png`, `favicon.ico` |

**Renaming the business:** change `name` in `site.ts`, then replace the logo files, or set `logo.horizontal` and `logo.stacked` to `null` to show the new name as text beside the mark. The mark itself is in `src/components/brand/logo-paths.ts`.

## Connect the forms

Both forms post to `src/app/api/lead/route.ts`. **Until you connect a destination, the forms tell visitors plainly that nothing was sent.** Copy `.env.example` to `.env.local` and choose one option:

**Option A: email with Resend**

1. Create a Resend account, verify your sending domain and create an API key.
2. Set `RESEND_API_KEY`, `LEAD_TO_EMAIL` and `LEAD_FROM_EMAIL`. All three are required.
3. Restart the server and submit a test request. Replying to the email replies to the customer.

**Option B: webhook (CRM, Zapier, Make)**

Set `LEAD_WEBHOOK_URL` to an https address. Each lead arrives as JSON. If you set `LEAD_WEBHOOK_SECRET`, it is sent as a bearer token.

For a different email provider, add a branch in `src/lib/deliver-lead.ts`.

**Spam protection:** a hidden trap field, a minimum fill time, a same-origin check, a size limit and a limit of 5 requests per address every 10 minutes. The rate limit is held in memory per server instance. If spam becomes a problem, add a Vercel Firewall rate-limit rule for `/api/lead`, or a CAPTCHA.

## Turn on live website audits

Without a key, the audit tool shows a fixed report labelled "Sample report". To measure real sites, create a PageSpeed Insights API key in Google Cloud Console and set `PAGESPEED_API_KEY`. Live reports show Google's Best Practices score in place of the sample's Mobile usability score, because Google no longer provides one. If a live scan fails, visitors see an error and never sample numbers in its place.

## Deploy to Vercel

1. Import the repository and set **Root Directory** to `northline-media`.
2. Add the environment variables you need, including `NEXT_PUBLIC_SITE_URL` (for example `https://yourdomain.com`).
3. Deploy, then send a test through each form.

`NEXT_PUBLIC_SITE_URL` is read at build time, so redeploy after changing it.

## Before you publish

- [ ] Have a lawyer review `/privacy` and `/terms` and fill in every item in [brackets]. Then set `legal.isDraft` to `false` in `site.ts`, which removes the notice and lets search engines list both pages.
- [ ] Add real contact details in `site.ts`. Empty ones stay hidden.
- [ ] Connect and test the forms.
- [ ] Confirm that the service descriptions and FAQs match what you will deliver.
- [ ] Set `NEXT_PUBLIC_SITE_URL`.

## About the demonstrations

Harlow & Pine Landscaping and Brightwater Plumbing are fictional. The dashboard figures are invented and labelled as illustrative. The receptionist demo is a script in the browser (`src/lib/receptionist.ts`). It uses no AI service and sends nothing.

## Fonts

Geist, and Archivo Expanded for headings. Both are self-hosted under the SIL Open Font License.
