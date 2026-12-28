import { afterEach, describe, expect, it, vi } from "vitest";
import { faqs, settledFaqs } from "@/config/faq";
import { site } from "@/config/site";
import { track } from "@/lib/analytics";
import { isIndexable } from "@/lib/env";

afterEach(() => vi.resetModules());

describe("isIndexable", () => {
  it.each([
    ["", undefined, false], ["http://localhost:3000", undefined, false], ["https://northline.example", undefined, true],
    ["https://northline.example", "production", true], ["https://northline.example", "preview", false], ["", "production", false],
  ])("address %j on %j gives %j", (address, environment, expected) => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", address);
    vi.stubEnv("VERCEL_ENV", environment);
    expect(isIndexable()).toBe(expected);
  });
});

it("keeps undecided policies out of structured data", () => {
  const undecided = faqs.filter((faq) => faq.policy && !site.policies[faq.policy]);
  for (const faq of undecided) expect(settledFaqs).not.toContain(faq);
});

describe("analytics", () => {
  const load = async (endpoint: string, navigator: object = {}) => {
    const fetchMock = vi.fn<(url: string, init: RequestInit) => Promise<Response>>(async () => new Response());
    vi.stubGlobal("fetch", fetchMock);
    vi.stubGlobal("navigator", navigator);
    vi.stubGlobal("window", { location: { pathname: "/pricing" } });
    vi.stubEnv("NEXT_PUBLIC_ANALYTICS_ENDPOINT", endpoint);
    vi.resetModules();
    const analytics: { track: typeof track } = await import("@/lib/analytics");
    analytics.track({ name: "form_start", form: "audit" });
    return fetchMock;
  };
  it("sends nothing until configured", async () => expect(await load("")).not.toHaveBeenCalled());
  it("respects Do Not Track and Global Privacy Control", async () => {
    expect(await load("https://a.example/e", { doNotTrack: "1" })).not.toHaveBeenCalled();
    expect(await load("https://a.example/e", { globalPrivacyControl: true })).not.toHaveBeenCalled();
  });
  it("sends only the event and path", async () => {
    const fetchMock = await load("https://a.example/e");
    expect(JSON.parse(fetchMock.mock.calls[0][1].body as string)).toEqual({ name: "form_start", form: "audit", path: "/pricing" });
  });
});
