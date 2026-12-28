/**
 * Scripted conversation used by the simulation. It matches simple keywords,
 * runs in the browser and sends nothing anywhere.
 */
import type { Industry } from "./industries";

export type Captured = { need?: string; name?: string; contact?: string; preferredTime?: string; urgent?: boolean };
type Step = "open" | "need" | "name" | "contact" | "time" | "done";
export type ChatState = { step: Step; captured: Captured };
export type Turn = { state: ChatState; reply: string; suggestions: string[] };

const TIMES = ["Tuesday, 8 to 10 am", "Wednesday, 1 to 3 pm", "Friday, 9 to 11 am"];
const COVERAGE = "We cover the town and about 20 miles around it. If you're near the edge, I can take your address and the office will check.";

const openSuggestions = (industry: Industry) => ["Request an appointment", "What services do you offer?", "How much does it cost?", industry.urgent.example];

export const opening = (industry: Industry): Turn => ({
  state: { step: "open", captured: {} },
  reply: `Thanks for contacting ${industry.business}. I'm an automated assistant. I can answer questions or request an appointment for you. How can I help?`,
  suggestions: openSuggestions(industry),
});

function answerFor(industry: Industry, input: string): string | undefined {
  const answers: [RegExp, string][] = [
    [/\b(hours?|open|clos(e|ed|ing)|weekends?|saturday|sunday)\b/i, `${industry.hours} Outside those hours I can take your details for a callback.`],
    [/\b(price|prices|pricing|cost|costs|how much|charge|fee|quote|estimate)\b/i, industry.price],
    [/\b(area|areas|where|located|location|cover|travel|come to)\b/i, COVERAGE],
    [/\b(services?|do you (do|fix|offer|install|repair|handle)|what can you)\b/i, industry.services],
    [/\b(human|person|agent|owner|robot|bot|ai)\b/i, "I'm an automated assistant. I can take your name and contact details so someone from the team can get back to you."],
  ];
  return answers.find(([match]) => match.test(input))?.[1];
}

const BOOKING = /\b(book|booking|appointment|schedule|visit|come out|call ?back|call me|need|yes|sure|ok(ay)?|request)\b/i;
const EXPLICIT_BOOKING = /\b(book|appointment|schedule)\b/i;

export function respond(industry: Industry, { step, captured }: ChatState, rawInput: string): Turn {
  const input = rawInput.trim().slice(0, 200);
  const prompts: Record<Step, [string, string[]]> = {
    open: ["", openSuggestions(industry)],
    need: ["What do you need help with?", [...industry.jobs]],
    name: ["What name should I put on the request?", ["Sam Carter"]],
    contact: ["What's the best phone number or email to reach you on?", ["555-0142", "sam@example.com"]],
    time: ["Which time would suit you best?", TIMES],
    done: ["", ["Start over"]],
  };
  const turn = (next: Step, details: Captured, lead = ""): Turn => ({
    state: { step: next, captured: details },
    reply: [lead, prompts[next][0]].filter(Boolean).join(" "),
    suggestions: prompts[next][1],
  });

  const answer = answerFor(industry, input);
  // Mid-request, a question gets an answer and then the pending prompt again.
  if (answer && step !== "open" && step !== "done" && input.endsWith("?")) return turn(step, captured, answer);

  switch (step) {
    case "need":
      return industry.urgent.match.test(input) ? urgentTurn() : turn("name", { ...captured, need: input }, "Got it.");
    case "name": {
      const name = input.replace(/^(my name is|my name's|i'm|i am|it's|this is)\s+/i, "").replace(/[.!]+$/, "");
      if (!/\p{L}{2,}/u.test(name)) return turn("name", captured, "Sorry, I didn't catch that.");
      return turn("contact", { ...captured, name }, `Thanks, ${name.split(" ")[0]}.`);
    }
    case "contact": {
      const contact = input.match(/[^\s@]+@[^\s@]+\.[a-z]{2,}/i)?.[0] ?? input.match(/\+?\d[\d\s().-]{5,}\d/)?.[0];
      if (!contact) return turn("contact", captured, "That doesn't look like a full phone number or email address.");
      if (captured.urgent) return finish({ ...captured, contact, preferredTime: "Callback as soon as possible" });
      return turn("time", { ...captured, contact }, "Perfect.");
    }
    case "time":
      return finish({ ...captured, preferredTime: input });
    default: {
      if (industry.urgent.match.test(input)) return urgentTurn();
      if (answer && !EXPLICIT_BOOKING.test(input))
        return { state: { step: "open", captured }, reply: `${answer} Would you like to request an appointment?`, suggestions: ["Yes, request an appointment", ...openSuggestions(industry).slice(1, 3)] };
      if (/^(no|nope|nah|thanks|thank you|bye|that's all)\b/i.test(input))
        return { state: { step: "done", captured }, reply: "You're welcome. Have a good day.", suggestions: ["Start over"] };
      if (BOOKING.test(input)) return turn("need", {}, "Happy to set that up.");
      return {
        state: { step: "open", captured },
        reply: "I'm not certain about that one, so I won't guess. I can take your details and have the office call you back, or answer questions about services, prices and hours.",
        suggestions: ["Request a callback", ...openSuggestions(industry).slice(1, 3)],
      };
    }
  }

  function urgentTurn(): Turn {
    return turn("name", { need: input, urgent: true }, `I'm sorry to hear that. ${industry.urgent.advice} I'll mark this as urgent.`);
  }
}

function finish(captured: Captured): Turn {
  const when = captured.urgent
    ? "I've flagged this for an urgent callback."
    : `I've requested ${captured.preferredTime}. The office will confirm the time with you.`;
  return { state: { step: "done", captured }, reply: `Thank you. ${when} Is there anything else?`, suggestions: ["Start over", "What are your hours?"] };
}

/** The note the owner would read. Null until the details are complete. */
export function summarize({ need, name, contact, preferredTime, urgent }: Captured): string | null {
  if (!need || !name || !contact || !preferredTime) return null;
  const timing = urgent ? "Asked for a callback as soon as possible." : `Asked for ${preferredTime}. Not confirmed yet.`;
  return `${urgent ? "Urgent. " : ""}${name} contacted you about: ${need.replace(/[.!?]+$/, "")}. ${timing} Reach them on ${contact}.`;
}
