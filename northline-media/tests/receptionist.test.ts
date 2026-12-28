import { describe, expect, it } from "vitest";
import { opening, respond, summarize } from "@/lib/receptionist/engine";
import { getIndustry, industries } from "@/lib/receptionist/industries";

const plumbing = getIndustry("plumbing");
const run = (industry: typeof plumbing, ...inputs: string[]) => inputs.reduce((turn, input) => respond(industry, turn.state, input), opening(industry));

describe.each(industries)("$label simulation", (industry) => {
  it("captures a request and summarizes it", () => {
    const { state, reply } = run(industry, "Request an appointment", industry.jobs[0], "My name is Sam Carter.", "sam@example.com", "Friday, 9 to 11 am");
    expect(state).toEqual({ step: "done", captured: { need: industry.jobs[0], name: "Sam Carter", contact: "sam@example.com", preferredTime: "Friday, 9 to 11 am" } });
    expect(reply).toContain("office will confirm");
    expect(summarize(state.captured)).toContain("Not confirmed yet");
  });
  it("treats its own example emergency as urgent, with advice", () => {
    const first = run(industry, industry.urgent.example);
    expect(first.reply).toContain(industry.urgent.advice);
    const { state } = run(industry, industry.urgent.example, "Sam", "call 555-0142");
    expect(state).toMatchObject({ step: "done", captured: { urgent: true, contact: "555-0142" } });
    expect(summarize(state.captured)).toMatch(/^Urgent/);
  });
  it("answers with its own details", () => {
    expect(run(industry, "What services do you offer?").reply).toContain(industry.services);
    expect(run(industry, "How much does it cost?").reply).toContain(industry.price);
    expect(run(industry, "What are your hours?").reply).toContain(industry.hours);
  });
  it("never mistakes a normal job for an emergency", () => {
    for (const job of industry.jobs) expect(run(industry, "Request an appointment", job).state.captured.urgent).toBeUndefined();
  });
});

describe("conversation rules", () => {
  it("answers questions mid-request without losing its place", () => {
    const turn = run(plumbing, "Request an appointment", "Drain", "What are your hours?");
    expect(turn.state.step).toBe("name");
    expect(turn.reply).toContain("Monday to Friday");
  });
  it("asks again for incomplete contact details", () => expect(run(plumbing, "Request an appointment", "Drain", "Sam", "555").state.step).toBe("contact"));
  it("does not guess at unknown questions", () => expect(run(plumbing, "Tell me a joke").reply).toContain("won't guess"));
  it("starts a second request clean after an urgent one", () =>
    expect(run(plumbing, "Burst pipe", "Sam", "555-0142", "What are your hours?", "Yes, request an appointment").state.captured).toEqual({}));
  it("has no summary until the details are complete", () => expect(summarize(run(plumbing, "Request an appointment", "Drain").state.captured)).toBeNull());
});
