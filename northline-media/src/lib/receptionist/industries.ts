/** Fictional businesses used by the receptionist simulation. */
export type IndustryId = "landscaping" | "plumbing" | "roofing" | "electrical" | "hvac";

export type Industry = {
  id: IndustryId;
  label: string;
  business: string;
  services: string;
  price: string;
  hours: string;
  /** Example jobs offered as quick replies. */
  jobs: [string, string, string];
  urgent: { match: RegExp; example: string; advice: string };
};

const DANGER = "If anyone is in danger, call your local emergency number first.";

export const industries: Industry[] = [
  {
    id: "landscaping",
    label: "Landscaping",
    business: "Fernhill Garden Co.",
    services: "We handle lawn care, planting, patios and paths, tree pruning and seasonal cleanups.",
    price: "Garden visits start at $75. Larger jobs such as patios are quoted after someone sees the site, and the quote is free.",
    hours: "The office is open Monday to Friday, 7 am to 4 pm.",
    jobs: ["Weekly lawn care", "A new patio", "Spring cleanup"],
    urgent: { match: /\b(fallen|storm damage|tree (is |has )?(down|fell|falling)|blocking)\b/i, example: "A tree has fallen", advice: `${DANGER} Keep everyone away from the tree, and stay well clear if it's touching a power line.` },
  },
  {
    id: "plumbing",
    label: "Plumbing",
    business: "Tideway Plumbing",
    services: "We handle leaks, blocked drains, water heaters, and bathroom and kitchen installs.",
    price: "A standard visit is $89, and that goes toward the repair if you go ahead. The plumber confirms any further cost before starting work.",
    hours: "The office is open Monday to Friday, 8 am to 5 pm.",
    jobs: ["Blocked kitchen drain", "Water heater problem", "New bathroom install"],
    urgent: { match: /\b(leak(s|ing)?|burst|flood(s|ed|ing)?|overflow(ing)?|no water)\b/i, example: "I have a leak!", advice: "If water is still running, turn off your main shutoff valve now." },
  },
  {
    id: "roofing",
    label: "Roofing",
    business: "Highcourse Roofing",
    services: "We handle repairs, full replacements, inspections, gutters and storm damage.",
    price: "Inspections are free. Repairs and replacements are quoted in writing after the inspection, because it depends on the roof.",
    hours: "The office is open Monday to Friday, 7 am to 5 pm.",
    jobs: ["Roof inspection", "Missing shingles", "Full replacement quote"],
    urgent: { match: /\b(leak(s|ing)?|water (is )?(coming|dripping)|storm|hole|collaps(e|ed|ing))\b/i, example: "My roof is leaking", advice: `${DANGER} Put a bucket under the leak and please don't climb onto the roof.` },
  },
  {
    id: "electrical",
    label: "Electrical",
    business: "Brightside Electric",
    services: "We handle panel upgrades, lighting, outlets, EV chargers and fault finding.",
    price: "A service call is $95, which covers the first half hour. The electrician agrees any further cost with you first.",
    hours: "The office is open Monday to Friday, 8 am to 5 pm.",
    jobs: ["Install an EV charger", "Outlet not working", "Panel upgrade"],
    urgent: { match: /\b(spark(s|ing)?|burning|smoke|shock(ed|s)?|fire|no power)\b/i, example: "An outlet is sparking", advice: "If you see smoke or flames, leave and call your local emergency number. Otherwise stay away from it, and turn that breaker off if you can reach the panel safely." },
  },
  {
    id: "hvac",
    label: "HVAC",
    business: "Fairweather Heating & Air",
    services: "We handle heating and cooling repairs, tune-ups, new systems and thermostats.",
    price: "A diagnostic visit is $99. You get a price for the repair before any work begins.",
    hours: "The office is open Monday to Friday, 8 am to 6 pm.",
    jobs: ["AC not cooling", "Furnace tune-up", "Quote for a new system"],
    urgent: { match: /\b(gas|carbon monoxide|no heat|burning|smoke|fire)\b/i, example: "I have no heat", advice: "If you smell gas or a carbon monoxide alarm is sounding, leave the building and call your local emergency number." },
  },
];

export const getIndustry = (id: IndustryId): Industry => industries.find((industry) => industry.id === id)!;
