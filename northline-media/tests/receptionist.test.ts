import { describe, expect, it } from "vitest";
import { openingTurn, respond } from "@/lib/receptionist";

const run = (...inputs: string[]) => inputs.reduce((turn, input) => respond(turn.state, input), openingTurn);

describe("receptionist demo", () => {
  it("captures a full booking", () => {
    const { state, reply } = run("Book an appointment", "Blocked kitchen drain", "My name is Sam Carter.", "555-0142", "Friday, 9 to 11 am");
    expect(state).toEqual({ step: "done", captured: { need: "Blocked kitchen drain", name: "Sam Carter", phone: "555-0142", preferredTime: "Friday, 9 to 11 am" } });
    expect(reply).toContain("office will confirm");
  });
  it("marks emergencies urgent and skips scheduling", () =>
    expect(run("I have a leak!", "Sam", "call 555-0142").state).toMatchObject({ step: "done", captured: { urgent: true, phone: "555-0142" } }));
  it("answers questions mid-booking without losing its place", () => {
    const turn = run("Book an appointment", "Drain", "What are your hours?");
    expect(turn.state.step).toBe("name");
    expect(turn.reply).toContain("Monday to Friday");
  });
  it("asks again for an incomplete phone number", () => expect(run("Book an appointment", "Drain", "Sam", "555").state.step).toBe("phone"));
  it("does not guess at unknown questions", () => expect(run("Tell me a joke").reply).toContain("won't guess"));
  it("starts a second booking clean after an urgent one", () =>
    expect(run("Burst pipe", "Sam", "555-0142", "What are your hours?", "Yes, book a visit").state.captured).toEqual({}));
});
