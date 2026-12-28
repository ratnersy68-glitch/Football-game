import { describe, expect, it } from "vitest";
import { describeLead, normalizeUrl, parseLead, validateLead, type AuditLead } from "@/lib/validation";

const good: AuditLead = { type: "audit", name: "Sam Carter", business: "Carter Roofing", email: "sam@example.com", website: "example.com", services: [] };

describe("normalizeUrl", () => {
  it.each([["example.com", "https://example.com/"], ["http://example.com/a", "http://example.com/a"], [" www.example.co.uk ", "https://www.example.co.uk/"]])("accepts %s", (input, output) =>
    expect(normalizeUrl(input)).toBe(output));
  it.each([
    "", "example", "localhost:3000", "http://127.0.0.1", "http://2130706433", "http://0x7f.1", "http://169.254.169.254/latest", "ftp://example.com", "javascript:alert(1)",
    "https://user:pass@example.com", "a b.com", "http://printer.local", "http://metadata.google.internal", "http://[::1]/", "https://example.com:8080",
  ])("rejects %s", (input) => expect(normalizeUrl(input)).toBeNull());
});

describe("validateLead", () => {
  it("accepts a complete lead", () => expect(validateLead(good)).toEqual({}));
  it("requires only name, business and email", () => {
    expect(Object.keys(validateLead(parseLead({ type: "audit" })!)).sort()).toEqual(["business", "email", "name"]);
    expect(validateLead({ ...good, website: "" })).toEqual({});
  });
  it("checks the website when one is given", () => expect(validateLead({ ...good, website: "not a site" }).website).toBeTruthy());
});

describe("parseLead", () => {
  it("drops unknown services and wrong types", () =>
    expect(parseLead({ ...good, services: ["local-seo", "local-seo", "hack", 4], name: 9 })).toMatchObject({ services: ["local-seo"], name: "" }));
  it.each([null, "x", [], {}, { type: "other" }])("rejects %j", (input) => expect(parseLead(input)).toBeNull());
});

it("describes a lead without a website", () => expect(describeLead({ ...good, website: "", services: ["local-seo"] })).toContain("Website: Not given\nWas looking at: Local SEO"));

it("shows submission times in Eastern time, summer and winter", () => {
  expect(describeLead(good, new Date("2026-12-28T19:05:00Z"))).toMatch(/Submitted: Monday, December 28, 2026 at 2:05\sPM EST/);
  expect(describeLead(good, new Date("2026-07-01T19:05:00Z"))).toMatch(/Submitted: Wednesday, July 1, 2026 at 3:05\sPM EDT/);
});
