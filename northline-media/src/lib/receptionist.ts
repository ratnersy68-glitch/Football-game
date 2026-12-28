/**
 * Scripted conversation for the receptionist demo. It runs in the browser,
 * uses simple keyword matching and sends nothing anywhere.
 */
export const demoBusiness = "Brightwater Plumbing";

export type Captured = { name?: string; phone?: string; need?: string; preferredTime?: string; urgent?: boolean };
type Step = "open" | "need" | "name" | "phone" | "time" | "done";
export type ChatState = { step: Step; captured: Captured };
export type Turn = { state: ChatState; reply: string; suggestions: string[] };

const OPEN_SUGGESTIONS = ["Book an appointment", "What are your hours?", "How much is a visit?", "I have a leak!"];
const TIMES = ["Tuesday, 8 to 10 am", "Wednesday, 1 to 3 pm", "Friday, 9 to 11 am"];

export const openingTurn: Turn = {
  state: { step: "open", captured: {} },
  reply: `Thanks for contacting ${demoBusiness}. I'm the automated assistant. I can answer questions or request an appointment for you. How can I help?`,
  suggestions: OPEN_SUGGESTIONS,
};

const answers: { match: RegExp; reply: string }[] = [
  { match: /\b(hours?|open|clos(e|ed|ing)|weekends?|saturday|sunday)\b/i, reply: "The office is open Monday to Friday, 8 am to 5 pm. Outside those hours I can take your details for a callback." },
  { match: /\b(price|prices|pricing|cost|costs|how much|charge|fee|quote|estimate)\b/i, reply: "A standard visit is $89, and that goes toward the repair if you go ahead. The plumber confirms any further cost before starting work." },
  { match: /\b(area|areas|where|located|location|cover|travel|come to)\b/i, reply: "We cover the town and about 20 miles around it. If you're near the edge, I can take your address and the office will check." },
  { match: /\b(services?|do you (do|fix|offer|install|repair)|what can you)\b/i, reply: "We handle leaks, blocked drains, water heaters, and bathroom and kitchen installs." },
  { match: /\b(human|person|someone|agent|owner|robot|bot|ai)\b/i, reply: "I'm an automated assistant. I can take your name and number so someone from the team can call you back." },
];

const EMERGENCY = /\b(leak(s|ing)?|burst|flood(s|ed|ing)?|emergency|urgent|overflow(ing)?|no (hot )?water)\b/i;
const BOOKING = /\b(book|booking|appointment|schedule|visit|come out|call ?back|call me|need|yes|sure|ok(ay)?)\b/i;

const prompts: Record<Step, { ask: string; suggestions: string[] }> = {
  open: { ask: "Is there anything else I can help with?", suggestions: OPEN_SUGGESTIONS },
  need: { ask: "What do you need help with?", suggestions: ["Blocked kitchen drain", "Water heater problem", "New bathroom install"] },
  name: { ask: "What name should I put on the request?", suggestions: ["Sam Carter"] },
  phone: { ask: "What's the best number to reach you on?", suggestions: ["555-0142"] },
  time: { ask: "Which time would suit you best?", suggestions: TIMES },
  done: { ask: "", suggestions: ["Start over"] },
};

const turn = (step: Step, captured: Captured, lead = ""): Turn => ({
  state: { step, captured },
  reply: [lead, prompts[step].ask].filter(Boolean).join(" "),
  suggestions: prompts[step].suggestions,
});

export function respond({ step, captured }: ChatState, rawInput: string): Turn {
  const input = rawInput.trim().slice(0, 200);
  if (/^start over$/i.test(input)) return openingTurn;

  const answer = answers.find((item) => item.match.test(input))?.reply;
  // Mid-booking, a question gets an answer and then the pending prompt again.
  if (answer && step !== "open" && step !== "done" && input.endsWith("?")) return turn(step, captured, answer);

  switch (step) {
    case "need":
      return turn("name", { ...captured, need: input }, "Got it.");
    case "name": {
      const name = input.replace(/^(my name is|my name's|i'm|i am|it's|this is)\s+/i, "").replace(/[.!]+$/, "");
      if (!/\p{L}{2,}/u.test(name)) return turn("name", captured, "Sorry, I didn't catch that.");
      return turn("phone", { ...captured, name }, `Thanks, ${name.split(" ")[0]}.`);
    }
    case "phone": {
      const phone = input.match(/\+?[\d][\d\s().-]{5,}\d/)?.[0];
      if (!phone) return turn("phone", captured, "That doesn't look like a full phone number.");
      if (captured.urgent) return finish({ ...captured, phone, preferredTime: "Callback as soon as possible" });
      return turn("time", { ...captured, phone }, "Perfect.");
    }
    case "time":
      return finish({ ...captured, preferredTime: input });
    default: {
      if (EMERGENCY.test(input))
        return turn("name", { need: input, urgent: true }, "I'm sorry to hear that. If water is still running, turn off your main shutoff valve now. I'll mark this as urgent.");
      if (answer && !/\b(book|appointment|schedule)\b/i.test(input)) {
        return { state: { step: "open", captured }, reply: `${answer} Would you like to request an appointment?`, suggestions: ["Yes, book a visit", ...OPEN_SUGGESTIONS.slice(1, 3)] };
      }
      if (/^(no|nope|nah|thanks|thank you|bye|that's all)\b/i.test(input))
        return { state: { step: "done", captured }, reply: "You're welcome. Have a good day.", suggestions: ["Start over"] };
      if (BOOKING.test(input)) return turn("need", {}, "Happy to set that up.");
      return { state: { step: "open", captured }, reply: "I'm not certain about that one, so I won't guess. I can take your details and have the office call you back, or answer questions about hours, prices and service areas.", suggestions: ["Request a callback", ...OPEN_SUGGESTIONS.slice(1, 3)] };
    }
  }
}

function finish(captured: Captured): Turn {
  const when = captured.urgent
    ? "I've flagged this for an urgent callback."
    : `I've requested ${captured.preferredTime}. The office will confirm the time with you.`;
  return { state: { step: "done", captured }, reply: `Thank you. ${when} Is there anything else?`, suggestions: ["Start over", "What are your hours?"] };
}
