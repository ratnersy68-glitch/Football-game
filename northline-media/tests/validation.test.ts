import { describe, expect, it } from "vitest";
import { normalizeUrl, parseLead, validateLead, type AuditLead } from "@/lib/validation";

const good: AuditLead = {
  type: "audit", name: "Sam Carter", business: "Carter Roofing", email: "sam@example.com", phone: "", website: "example.com",
  noWebsite: false, services: ["local-seo"], goals: "More quote requests",
};

describe("normalizeUrl", () => {
  it.each([["example.com", "https://example.com/"], ["http://example.com/a", "http://example.com/a"], [" www.example.co.uk ", "https://www.example.co.uk/"]])("accepts %s", (input, output) =>
    expect(normalizeUrl(input)).toBe(output));
  it.each(["", "example", "localhost:3000", "http://127.0.0.1", "ftp://example.com", "javascript:alert(1)", "https://user:pass@example.com", "a b.com", "http://printer.local", "http://[::1]/"])("rejects %s", (input) =>
    expect(normalizeUrl(input)).toBeNull());
});

describe("validateLead", () => {
  it("accepts a complete lead without a phone number", () => expect(validateLead(good)).toEqual({}));
  it("reports every missing field", () =>
    expect(Object.keys(validateLead(parseLead({ type: "audit" })!)).sort()).toEqual(["business", "email", "goals", "name", "services", "website"]));
  it("skips the website when there isn't one", () => expect(validateLead({ ...good, website: "", noWebsite: true })).toEqual({}));
  it("checks optional phone numbers when given", () => {
    expect(validateLead({ ...good, phone: "12" }).phone).toBeTruthy();
    expect(validateLead({ ...good, phone: "+1 (555) 010-0142" }).phone).toBeUndefined();
  });
});

describe("parseLead", () => {
  it("drops unknown services and wrong types", () =>
    expect(parseLead({ ...good, services: ["local-seo", "local-seo", "hack", 4], name: 9 })).toMatchObject({ services: ["local-seo"], name: "" }));
  it.each([null, "x", [], {}, { type: "other" }])("rejects %j", (input) => expect(parseLead(input)).toBeNull());
});
