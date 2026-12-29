import type { EventType, Light, Space } from "@/lib/types";

// All text on the site, from section 5 of BUILD.md.
// Phone, address, hours and rating figures come from data/business.json.
export const copy = {
  label: "Concept by Faisal. Not the official site.",
  headline: "See your day take shape.",
  line: "Choose your event and watch the space get ready for it.",
  event: {
    question: "What are you planning?",
    choices: {
      wedding: "Wedding",
      party: "Party",
      corporate: "Corporate event",
      market: "Market",
      other: "Something else",
    } satisfies Record<EventType, string>,
  },
  guests: {
    question: "How many guests?",
    note: "The venue will confirm what fits.",
  },
  space: {
    question: "Where?",
    choices: { garden: "Garden", hall: "Hall", both: "Both" } satisfies Record<Space, string>,
  },
  scene: {
    seeGarden: "See the garden",
    seeHall: "See the hall",
    note: "Illustration only, not the real floor plan.",
  },
  ask: "Ask about a date",
  enquiry: {
    heading: "Ask about a date",
  },
  visit: {
    heading: "Visit or call",
    directions: "Get directions",
    hoursNote: "Holiday hours may differ. Please call first.",
    rating: (rating: number, reviews: number, date: string) =>
      `${rating} on Google from ${reviews} reviews, checked ${date}`,
  },
  footer: {
    credit: "Design concept made by Faisal to show the venue.",
    owner: "Owner screen (sample)",
  },
};

const setFor: Record<EventType, string> = {
  wedding: " set for a wedding",
  party: " set for a party",
  corporate: " set for a corporate event",
  market: " set for a market",
  other: "",
};

/** What a screen reader hears for the drawing. */
export function sceneLabel(event: EventType, view: "garden" | "hall", light: Light): string {
  const space = event === "other" ? `an empty ${view}` : `a ${view}`;
  return `Drawing of ${space} ${light === "dusk" ? "at dusk" : "by day"}${setFor[event]}`;
}
