import { opening, respond, type ChatState, type Turn } from "./engine";
import { getIndustry, type IndustryId } from "./industries";

/**
 * The demo talks to this interface, so the source of replies can change
 * without touching the UI. See "Connecting Vapi" in the README.
 */
export interface ReceptionistProvider {
  /** False for anything connected to a real assistant. The UI labels simulations. */
  readonly simulated: boolean;
  start(industry: IndustryId): Turn;
  reply(industry: IndustryId, state: ChatState, message: string): Promise<Turn>;
}

export const simulatedReceptionist: ReceptionistProvider = {
  simulated: true,
  start: (industry) => opening(getIndustry(industry)),
  async reply(industry, state, message) {
    // A short pause so the conversation reads naturally.
    await new Promise((resolve) => setTimeout(resolve, 600));
    return respond(getIndustry(industry), state, message);
  },
};
