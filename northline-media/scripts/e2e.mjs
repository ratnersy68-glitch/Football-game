/**
 * Browser checks for the running site. Start it first (npm run build && npm start), then: npm run e2e
 * Needs Playwright, which is not a project dependency. See the README.
 */
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium, devices } = require("playwright");
let axePath = null;
try { axePath = require.resolve("axe-core/axe.min.js"); } catch { console.log("axe-core not installed: skipping accessibility scans"); }

const base = process.env.BASE_URL ?? "http://localhost:3000";
const widths = [320, 375, 390, 430, 768, 1024, 1440, 1920];
const paths = [
  "/", "/services", "/services/website-development", "/services/local-seo", "/services/ai-receptionist", "/examples", "/examples/landscaping", "/examples/plumbing",
  "/examples/roofing", "/examples/electrical", "/pricing", "/about", "/contact", "/free-audit", "/privacy", "/terms", "/missing-page",
];

let failures = 0;
const check = (name, ok, detail = "") => {
  if (!ok) failures++;
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${detail}`}`);
};
const browser = await chromium.launch();
const open = async (path, options = {}) => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, ...options });
  page.setDefaultTimeout(8000);
  await page.goto(base + path, { waitUntil: "networkidle" });
  return page;
};
const focused = (page, read) => page.evaluate(`(${read})(document.activeElement)`);

async function layout(width) {
  const page = await browser.newPage({ viewport: { width, height: 850 }, reducedMotion: "reduce" });
  const problems = [];
  page.on("pageerror", (error) => problems.push(`${page.url()} ${error.message}`));
  page.on("console", (message) => { if (message.type() === "error" && !page.url().includes("missing")) problems.push(`${page.url()} ${message.text()}`); });
  for (const path of paths) {
    const response = await page.goto(base + path, { waitUntil: "networkidle" });
    if (response.status() !== (path === "/missing-page" ? 404 : 200)) problems.push(`${path} status ${response.status()}`);
    const found = await page.evaluate((phone) => {
      const visible = (element) => element.checkVisibility({ visibilityProperty: true }) && !element.closest("[inert], [aria-hidden=true]");
      const small = [...document.querySelectorAll("button, summary, select, input:not(.sr-only), nav a")].filter((element) => {
        const box = element.getBoundingClientRect();
        return visible(element) && box.width > 1 && box.left >= 0 && (box.height < 32 || box.width < 32);
      });
      const tiny = [...document.querySelectorAll("p, li, dd, dt, td, th, span, small, label, a")].filter((element) => visible(element) && element.childNodes.length && [...element.childNodes].some((node) => node.nodeType === 3 && node.textContent.trim()) && parseFloat(getComputedStyle(element).fontSize) < 12);
      return {
        overflow: document.documentElement.scrollWidth - innerWidth,
        headings: document.querySelectorAll("h1").length,
        small: phone ? small.map((element) => element.outerHTML.slice(0, 90)) : [],
        tiny: tiny.map((element) => element.textContent.slice(0, 40)),
      };
    }, width < 500);
    if (found.overflow > 0) problems.push(`${path} overflows by ${found.overflow}px`);
    if (found.headings !== 1) problems.push(`${path} has ${found.headings} h1 elements`);
    if (found.small.length) problems.push(`${path} small targets: ${found.small.join(" | ")}`);
    if (found.tiny.length) problems.push(`${path} tiny text: ${found.tiny.join(" | ")}`);
    if (axePath && (width === 390 || width === 1440)) {
      // axe is injected through evaluate, which the page's security policy allows.
      const { readFileSync } = await import("node:fs");
      await page.evaluate(readFileSync(axePath, "utf8"));
      const violations = await page.evaluate(() => window.axe.run().then(({ violations }) => violations.map((item) => `${item.id}: ${item.nodes.slice(0, 3).map((node) => `${node.target} ${node.any[0]?.message ?? ""}`).join(" | ")}`)));
      problems.push(...violations.map((item) => `${path} ${item}`));
    }
  }
  check(`layout at ${width}px`, problems.length === 0, `\n     ${problems.join("\n     ")}`);
  await page.close();
}

const flows = {
  async "home: dashboard, portfolio and slider"() {
    const page = await open("/");
    await page.getByRole("tab", { name: /customer inquiries/i }).focus();
    await page.keyboard.press("ArrowRight");
    check("dashboard tabs by arrow key", (await page.getByRole("tab", { name: /google visibility/i }).getAttribute("aria-selected")) === "true");
    await page.getByRole("tab", { name: "Landscaping" }).focus();
    await page.keyboard.press("End");
    check("portfolio tabs by keyboard", await page.getByRole("heading", { name: "Brightside Electric" }).isVisible());
    const handle = page.getByRole("slider", { name: /compare/i });
    await handle.scrollIntoViewIfNeeded();
    const box = await handle.boundingBox();
    await page.mouse.move(box.x + 28, box.y + 28);
    await page.mouse.down();
    await page.mouse.move(box.x + 330, box.y + 40, { steps: 6 });
    await page.mouse.up();
    check("slider by mouse", Number(await handle.getAttribute("aria-valuenow")) > 65);
    await handle.focus();
    await page.keyboard.press("Home");
    check("slider by keyboard", (await handle.getAttribute("aria-valuenow")) === "0");
    const question = page.locator("summary", { hasText: "Can I keep my existing domain?" });
    await question.focus();
    await page.keyboard.press("Enter");
    check("FAQ opens by keyboard", await page.getByText("It stays registered in your name").waitFor().then(() => true));
    await page.getByRole("tab", { name: "Roofing" }).click();
    await page.getByRole("link", { name: /open the roofing site/i }).click();
    await page.waitForURL(/examples\/roofing/);
    check("concept opens from portfolio", await page.getByText("Concept project").first().isVisible());
  },
  async "touch slider and mobile menu"() {
    const phone = { ...devices["iPhone 13"], defaultBrowserType: undefined };
    const page = await open("/", phone);
    const handle = page.getByRole("slider", { name: /compare/i });
    await handle.scrollIntoViewIfNeeded();
    const box = await handle.boundingBox();
    const client = await page.context().newCDPSession(page);
    const touch = (type, x) => client.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y: box.y + 28 }] });
    await touch("touchStart", box.x + 28);
    for (let step = 1; step <= 6; step++) await touch("touchMove", box.x + 28 - step * 15);
    await touch("touchEnd");
    check("slider by touch", Number(await handle.getAttribute("aria-valuenow")) < 35, await handle.getAttribute("aria-valuenow"));
    check("sticky audit button appears after scrolling", await page.locator("div.fixed a", { hasText: "Get My Free Audit" }).isVisible());
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.waitForTimeout(300);
    await page.keyboard.press("Escape");
    check("menu closes on Escape and returns focus", (await focused(page, "(element) => element.getAttribute('aria-label')")) === "Open menu");
    await page.waitForTimeout(300);
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.locator("#mobile-menu").getByRole("link", { name: "Examples" }).click();
    await page.waitForURL(/examples$/);
    await page.waitForTimeout(400);
    check("menu closes after navigation", (await page.locator("#mobile-menu").count()) === 0 && !(await page.evaluate(() => document.querySelector("main").inert)));
    await page.goto(`${base}/free-audit`);
    check("no sticky button on the form page", (await page.locator("div.fixed a", { hasText: "Get My Free Audit" }).count()) === 0);
  },
  async "audit tool"() {
    const page = await open("/services/local-seo");
    check("sample is labelled before any input", await page.getByText("Illustrative sample report — not a live analysis of your website.").isVisible());
    await page.getByRole("button", { name: "Check my site" }).click();
    check("invalid address explained and focused", (await page.getByText("Enter a web address like").isVisible()) && (await focused(page, "(element) => element.tagName")) === "INPUT");
    await page.getByLabel("Your website address").fill("example.com");
    await page.keyboard.press("Enter");
    check("says the site was not scanned", await page.getByText("We did not scan example.com").waitFor().then(() => true));
    for (const [status, text] of [[429, "Google's scanner is busy"], [502, "Google couldn't scan"]]) {
      await page.route("**/api/audit", (route) => route.fulfill({ status, json: { error: text } }));
      await page.getByRole("button", { name: "Check my site" }).click();
      await page.getByText(text).waitFor();
      check(`scan error ${status} shows no scores`, (await page.getByText(/of 100/).count()) === 0);
      await page.unroute("**/api/audit");
    }
    await page.route("**/api/audit", (route) => route.abort());
    await page.getByRole("button", { name: "Check my site" }).click();
    check("network failure handled", await page.getByText("Check your connection").waitFor().then(() => true));
  },
  async "receptionist"() {
    const page = await open("/services/ai-receptionist");
    for (const [label, business, job] of [["Roofing", "Highcourse Roofing", "Roof inspection"], ["HVAC", "Fairweather Heating & Air", "AC not cooling"]]) {
      await page.getByRole("radio", { name: label }).check({ force: true });
      check(`${label}: business changes`, await page.getByText(`Thanks for contacting ${business}`).isVisible());
      for (const reply of ["Request an appointment", job, "Sam Carter", "555-0142", "Friday, 9 to 11 am"]) await page.getByRole("button", { name: reply, exact: true }).click().then(() => page.waitForTimeout(750));
      check(`${label}: lead summary appears`, await page.getByText(`Sam Carter contacted you about: ${job}`).isVisible());
    }
    await page.getByLabel("Your message").fill("I smell gas and have no heat");
    await page.keyboard.press("Enter");
    check("emergency gives safety advice", await page.getByText("leave the building").waitFor().then(() => true));
  },
  async "audit form"() {
    const page = await open("/free-audit?service=local-seo");
    // Always answered here, so these checks can never send a real email.
    await page.route("**/api/lead", (route) => route.fulfill({ status: 503, json: { status: "not_configured" } }));
    const submit = page.getByRole("main").getByRole("button", { name: "Get My Free Audit" });
    check("remembers the service", await page.getByText("You were looking at Local SEO").isVisible());
    await submit.click();
    check("errors shown and first field focused", (await page.getByText("Enter your full name.").isVisible()) && (await focused(page, "(element) => element.id")) === "audit-name");
    await page.getByLabel("Full name").fill("Sam Carter");
    await page.getByLabel("Business name").fill("Carter Roofing");
    await page.getByLabel("Business email").fill("sam@example.com");
    await page.waitForTimeout(1500);
    await submit.click();
    check("no website needed, and not claimed as sent", await page.getByText("isn't connected to an inbox").waitFor().then(() => true));
    check("answers kept", (await page.getByLabel("Business name").inputValue()) === "Carter Roofing");
    await page.route("**/api/lead", async (route) => { await new Promise((resolve) => setTimeout(resolve, 400)); await route.fulfill({ status: 200, json: { status: "sent" } }); });
    await submit.click();
    check("loading state", await page.getByRole("button", { name: "Sending" }).isDisabled());
    check("confirmation after delivery", await page.getByText("We've got your message").waitFor().then(() => true));
  },
  async "contact form"() {
    const page = await open("/contact");
    let posted = null;
    await page.route("**/api/lead", (route) => { posted = route.request().postDataJSON(); return route.fulfill({ status: 502, json: { status: "failed" } }); });
    await page.getByLabel("Full name").fill("Sam Carter");
    await page.getByLabel("Business name").fill("Carter Roofing");
    await page.getByLabel("Email", { exact: true }).fill("sam@example.com");
    await page.getByLabel("Website").fill("not a site");
    await page.getByLabel("Message").fill("Do you work with roofers?");
    await page.getByRole("button", { name: "Send message" }).click();
    check("contact form checks the website", posted === null && (await focused(page, "(element) => element.id")) === "contact-website");
    await page.getByLabel("Website").fill("example.com");
    await page.getByRole("button", { name: "Send message" }).click();
    await page.getByText("Your request was not sent").waitFor();
    check("failed delivery is not shown as success", posted.business === "Carter Roofing" && posted.website === "example.com" && (await page.getByText("We've got your message").count()) === 0);
    check("contact email shown", (await page.locator('a[href^="mailto:"]').count()) >= 2);
  },
  async "concept sites"() {
    const page = await open("/examples/landscaping");
    await page.getByRole("button", { name: "Winter" }).click();
    check("landscaping seasons", await page.getByText("Snow clearing").isVisible());
    await page.getByLabel("Your name").fill("Sam");
    await page.getByLabel("Phone or email").fill("555-0142");
    await page.getByRole("button", { name: "Ask for a visit" }).click();
    check("concept form admits nothing was sent", await page.getByText("nothing was sent").isVisible());
    await page.goto(`${base}/examples/plumbing`);
    await page.getByRole("button", { name: "No hot water" }).click();
    check("plumbing problems", await page.getByText("pilot light").isVisible());
    await page.goto(`${base}/examples/roofing`);
    await page.getByRole("button", { name: "Natural slate" }).click();
    check("roofing materials", await page.getByRole("img", { name: /natural slate roof/i }).isVisible());
    await page.goto(`${base}/examples/electrical`);
    await page.getByRole("switch", { name: /Panel upgrades/ }).click();
    check("electrical breakers", (await page.getByRole("img", { name: /Kitchen/ }).count()) === 1);
    await page.getByRole("link", { name: "All examples" }).click();
    await page.waitForURL(/examples$/);
    check("concepts lead back to the agency", true);
  },
  async "indexing, headers and no JavaScript"() {
    const page = await open("/", { javaScriptEnabled: false });
    check("content without JavaScript", await page.getByText("Clear starting prices").isVisible());
    const response = await page.request.get(base);
    const headers = response.headers();
    check("security headers", Boolean(headers["content-security-policy"]?.includes("default-src 'self'") && headers["x-content-type-options"]));
    check("local build is not indexable", headers["x-robots-tag"]?.includes("noindex") && (await (await page.request.get(`${base}/robots.txt`)).text()).includes("Disallow: /"));
  },
};

await Promise.all([
  ...Object.entries(flows).map(([name, run]) => run().catch((error) => check(name, false, error.message.slice(0, 400)))),
  (async () => { for (const width of widths.slice(0, 4)) await layout(width); })(),
  (async () => { for (const width of widths.slice(4)) await layout(width); })(),
]);
await browser.close();
console.log(failures ? `\n${failures} failed` : "\nAll browser checks passed");
process.exit(failures ? 1 : 0);
