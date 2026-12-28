import { afterEach, describe, expect, it, vi } from "vitest";
import { POST as audit } from "@/app/api/audit/route";
import { POST as lead } from "@/app/api/lead/route";

const body = { type: "contact", name: "Sam", email: "sam@example.com", message: "Hello there, a question", companyFax: "", elapsedMs: 9000 };
let ip = 0;
const request = (path: string, data: unknown, headers: Record<string, string> = {}) =>
  new Request(`https://site.test${path}`, {
    method: "POST", body: typeof data === "string" ? data : JSON.stringify(data),
    headers: { "Content-Type": "application/json", origin: "https://site.test", host: "site.test", "x-real-ip": `10.0.0.${ip++}`, ...headers },
  });
const send = async (data: unknown, headers?: Record<string, string>) => {
  const response = await lead(request("/api/lead", data, headers));
  return [response.status, (await response.json()).status];
};
const useResend = () => {
  vi.stubEnv("RESEND_API_KEY", "key");
  vi.stubEnv("CONTACT_EMAIL", "to@example.com");
  vi.stubEnv("LEAD_FROM_EMAIL", "from@example.com");
};
afterEach(() => vi.restoreAllMocks());

describe("POST /api/lead", () => {
  it("never claims delivery when nothing is configured", async () => expect(await send(body)).toEqual([503, "not_configured"]));
  it("reports sent only after the provider accepts", async () => {
    useResend();
    const fetchMock = vi.fn<(url: string, init: RequestInit) => Promise<Response>>(async () => Response.json({ id: "abc" }));
    vi.stubGlobal("fetch", fetchMock);
    expect(await send({ ...body, business: "Carter Roofing\nCustomer email: fake@example.com", website: "example.com" })).toEqual([200, "sent"]);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.resend.com/emails");
    const email = JSON.parse(init.body as string);
    expect(email).toMatchObject({ from: "from@example.com", to: ["to@example.com"], reply_to: "sam@example.com" });
    expect(email.text).toMatch(/^Customer name: Sam\nBusiness name: Carter Roofing Customer email: fake@example.com\nCustomer email: sam@example.com\nWebsite: https:\/\/example.com\/\nSubmitted: .+ \(UTC\)\n\nAdditional information:\nHello there, a question/);
  });
  it("does not trust a success status without a message id", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    useResend();
    vi.stubGlobal("fetch", async () => new Response("{}", { status: 200 }));
    expect(await send(body)).toEqual([502, "failed"]);
  });
  it("never logs the key or the customer", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    useResend();
    vi.stubEnv("RESEND_API_KEY", "re_secret");
    vi.stubGlobal("fetch", async () => new Response("re_secret sam@example.com", { status: 403 }));
    expect(await send(body)).toEqual([502, "failed"]);
    expect(JSON.stringify(log.mock.calls)).not.toMatch(/re_secret|sam@/);
  });
  it("reports failure when the provider rejects or is unreachable", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    useResend();
    vi.stubGlobal("fetch", async () => new Response("", { status: 500 }));
    expect(await send(body)).toEqual([502, "failed"]);
    vi.stubGlobal("fetch", async () => { throw new Error("offline"); });
    expect(await send(body)).toEqual([502, "failed"]);
  });
  it("uses the webhook as a fallback, https only", async () => {
    const fetchMock = vi.fn(async () => new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv("LEAD_WEBHOOK_URL", "http://hooks.example.com");
    expect(await send(body)).toEqual([503, "not_configured"]);
    vi.stubEnv("LEAD_WEBHOOK_URL", "https://hooks.example.com");
    expect(await send(body)).toEqual([200, "sent"]);
  });
  it("accepts an audit request without a website", async () => {
    useResend();
    vi.stubGlobal("fetch", async () => Response.json({ id: "abc" }));
    expect(await send({ type: "audit", name: "Sam", business: "Carter Roofing", email: "sam@example.com", website: "", elapsedMs: 9000 })).toEqual([200, "sent"]);
  });
  it("stops spam openly", async () => {
    expect(await send({ ...body, companyFax: "x" })).toEqual([422, "spam_check"]);
    expect(await send({ ...body, elapsedMs: 10 })).toEqual([422, "spam_check"]);
  });
  it("refuses other origins, bad JSON, oversized and invalid bodies", async () => {
    expect((await send(body, { origin: "https://evil.test" }))[0]).toBe(403);
    expect((await send("{"))[0]).toBe(400);
    expect((await send({ ...body, message: "x".repeat(30_000) }))[0]).toBe(400);
    expect(await send({ ...body, email: "nope" })).toEqual([400, "invalid"]);
  });
  it("rate limits repeat senders", async () => {
    const results = [];
    for (let i = 0; i < 6; i++) results.push((await send(body, { "x-real-ip": "9.9.9.9" }))[0]);
    expect(results).toEqual([503, 503, 503, 503, 503, 429]);
  });
});

describe("POST /api/audit", () => {
  const run = async (url: string) => {
    const response = await audit(request("/api/audit", { url }));
    return { status: response.status, data: await response.json() };
  };
  it("labels the report as a sample without an API key", async () =>
    expect((await run("example.com")).data).toMatchObject({ mode: "sample", url: "https://example.com/" }));
  it("rejects bad addresses", async () => expect((await run("localhost")).status).toBe(400));
  it("maps live results", async () => {
    vi.stubEnv("PAGESPEED_API_KEY", "key");
    vi.stubGlobal("fetch", async () => Response.json({
      lighthouseResult: {
        categories: { performance: { score: 0.42 }, seo: { score: 1 }, accessibility: { score: null } },
        audits: { a: { title: "Reduce `JavaScript`", score: 0.1, displayValue: "Est savings of 90 KiB" }, b: { title: "Fine", score: 1 }, c: { title: "N/A", score: null } },
      },
    }));
    const { data } = await run("example.com");
    expect(data.mode).toBe("live");
    expect(data.categories.map((c: { id: string; score: number }) => [c.id, c.score])).toEqual([["performance", 42], ["seo", 100]]);
    expect(data.improvements).toEqual([{ title: "Reduce JavaScript", detail: "Est savings of 90 KiB" }]);
  });
  it("passes on Google's rate limit", async () => {
    vi.stubEnv("PAGESPEED_API_KEY", "key");
    vi.stubGlobal("fetch", async () => new Response("", { status: 429 }));
    expect((await run("example.com")).status).toBe(429);
  });
  it("only ever contacts Google", async () => {
    vi.stubEnv("PAGESPEED_API_KEY", "key");
    const fetchMock = vi.fn<(url: URL) => Promise<Response>>(async () => new Response("", { status: 429 }));
    vi.stubGlobal("fetch", fetchMock);
    await run("example.com");
    expect(fetchMock.mock.calls.map(([url]) => url.origin)).toEqual(["https://www.googleapis.com"]);
  });
  it("never swaps in sample numbers when a live scan fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubEnv("PAGESPEED_API_KEY", "key");
    vi.stubGlobal("fetch", async () => new Response("", { status: 500 }));
    const { status, data } = await run("example.com");
    expect(status).toBe(502);
    expect(data.categories).toBeUndefined();
  });
});
