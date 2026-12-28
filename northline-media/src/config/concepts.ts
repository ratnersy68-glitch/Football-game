export type Concept = {
  slug: "landscaping" | "plumbing" | "roofing" | "electrical";
  business: string;
  trade: string;
  headline: string;
  /** What a business owner should notice. */
  idea: string;
  tryThis: string;
  highlights: string[];
  alt: string;
};

export const conceptLabel = "Concept project — created to demonstrate our design capabilities.";

/** Fictional businesses. After changing a concept page, run `npm run capture-concepts`. */
export const concepts: Concept[] = [
  {
    slug: "landscaping",
    business: "Fernhill Garden Co.",
    trade: "Landscaping",
    headline: "A garden for every season",
    idea: "A garden plan drawn from above does the selling. It shows customers there's work worth booking all year, not only in spring.",
    tryThis: "Change the season and watch the garden change.",
    highlights: ["Seasonal services", "Quote request on every screen", "Calm, natural look"],
    alt: "Fernhill Garden Co. website with a large illustrated garden plan seen from above and buttons for each season.",
  },
  {
    slug: "plumbing",
    business: "Tideway Plumbing",
    trade: "Plumbing",
    headline: "What's gone wrong?",
    idea: "People with a leak don't want to read. They tap the problem, learn what to do right now and see the number to call.",
    tryThis: "Tap the fixture that's giving you trouble.",
    highlights: ["Built around urgent problems", "Tap-to-call first", "Bright and friendly"],
    alt: "Tideway Plumbing website with four illustrated fixtures joined by a copper pipe: a sink, a drain, a water heater and a toilet.",
  },
  {
    slug: "roofing",
    business: "Highcourse Roofing",
    trade: "Roofing",
    headline: "A roof you can stop thinking about",
    idea: "Homeowners struggle to picture a new roof. Here they try materials on a house and compare them before asking for an inspection.",
    tryThis: "Switch the roofing material on the house.",
    highlights: ["Material picker", "Inspection request", "Bold and dependable"],
    alt: "Highcourse Roofing website with a wide illustrated house and buttons to change its roofing material.",
  },
  {
    slug: "electrical",
    business: "Brightside Electric",
    trade: "Electrical",
    headline: "Every room, working right",
    idea: "The service list is a breaker panel. Flip a switch and that part of the house lights up, so browsing services is easy to remember.",
    tryThis: "Flip the breakers to light the house.",
    highlights: ["Services as switches", "Safety advice up front", "Dark and distinctive"],
    alt: "Brightside Electric website showing a cutaway house at night with some rooms lit beside a breaker panel.",
  },
];

export const getConcept = (slug: Concept["slug"]) => concepts.find((concept) => concept.slug === slug)!;
export const conceptPath = (slug: Concept["slug"]) => `/examples/${slug}`;
