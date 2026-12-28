/**
 * Retakes the preview images in public/concepts from the live concept pages.
 * Start the site first (npm run build && npm start), then run:
 *   npx playwright install chromium   (once)
 *   npm run capture-concepts
 * Playwright is not a project dependency, so install it when you need this.
 */
import { createRequire } from "node:module";
import sharp from "sharp";

const { chromium } = createRequire(import.meta.url)("playwright");
const base = process.env.BASE_URL ?? "http://localhost:3000";
const sizes = [
  { name: "desktop", viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  { name: "mobile", viewport: { width: 390, height: 800 }, deviceScaleFactor: 2 },
];

const browser = await chromium.launch();
await Promise.all(
  ["landscaping", "plumbing", "roofing", "electrical"].flatMap((slug) =>
    sizes.map(async ({ name, ...options }) => {
      const page = await browser.newPage({ ...options, reducedMotion: "reduce" });
      await page.goto(`${base}/examples/${slug}`, { waitUntil: "networkidle" });
      // The notice belongs around the preview, not inside it.
      await page.addStyleTag({ content: 'aside[aria-label="About this concept"] { display: none }' });
      const image = await page.screenshot();
      await sharp(image).webp({ quality: 84 }).toFile(`public/concepts/${slug}-${name}.webp`);
    }),
  ),
);
await browser.close();
