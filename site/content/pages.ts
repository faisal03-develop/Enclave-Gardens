import type { EventType } from "@/lib/types";

// Text for every page except the planner, enquiry and owner screen, from section 5 of BUILD.md.
// It describes how to plan an event. It never says what the venue provides, because that is not confirmed.

export type EventSlug = "weddings" | "parties" | "corporate" | "markets";
export interface EventPage {
  slug: EventSlug; event: EventType; name: string; card: string; headline: string; line: string;
  setUp: [string, string, string]; settle: [string, string, string];
  extra?: string; button: string; others: [EventSlug, EventSlug];
}

export const eventPages: Record<EventSlug, EventPage> = {
  weddings: {
    slug: "weddings",
    event: "wedding",
    name: "Weddings",
    card: "An aisle, round tables and lights at dusk.",
    headline: "From the aisle to the last dance",
    line: "See the ceremony and the tables in one place before you book anything.",
    setUp: [
      "The aisle leads straight to the stage, so everyone sees you arrive.",
      "Round tables sit on both sides, close to the ceremony.",
      "String lights come on at dusk in the garden.",
    ],
    settle: [
      "Ceremony and reception in one space, or one in each?",
      "How many guests, including family who may bring others?",
      "If you choose the garden, what is the plan for rain?",
    ],
    button: "Plan a wedding",
    others: ["parties", "corporate"],
  },
  parties: {
    slug: "parties",
    event: "party",
    name: "Parties",
    card: "Tables around an open floor.",
    headline: "Put the floor in the middle",
    line: "Birthdays, anniversaries and reunions, with the tables pulled back to leave room.",
    setUp: [
      "The open floor sits in front of the stage, where the music is.",
      "Tables form a ring, so people can sit and still watch the floor.",
      "More guests add tables around the edge. The floor stays open.",
    ],
    settle: [
      "How many guests will want a seat at the same time?",
      "Live band, DJ or a speaker?",
      "What time does it need to end?",
    ],
    button: "Plan a party",
    others: ["weddings", "markets"],
  },
  corporate: {
    slug: "corporate",
    event: "corporate",
    name: "Corporate events",
    card: "Rows facing one screen.",
    headline: "Every seat faces the speaker",
    line: "Conferences, launches and training days, laid out in rows.",
    setUp: [
      "Two blocks of chairs leave a clear path down the middle.",
      "The screen and stage sit at the front, in view of every row.",
      "More guests add rows at the back.",
    ],
    settle: [
      "Rows for a talk, or tables for group work?",
      "What will you show on the screen, and who runs it?",
      "Do guests need a second space for food or breaks?",
    ],
    button: "Plan a corporate event",
    others: ["markets", "parties"],
  },
  markets: {
    slug: "markets",
    event: "market",
    name: "Markets",
    card: "Stalls with room to walk between.",
    headline: "Room to stop, and room to pass",
    line: "Set out the stalls, then check that people can still walk between them.",
    setUp: [
      "Stalls stand in lines, so visitors pass each one.",
      "The walkway stays open as you add more.",
      "There is no stage, which leaves the whole floor for traders.",
    ],
    settle: [
      "How many traders, and does each bring a stall?",
      "Which stalls need power?",
      "When can traders arrive to set up?",
    ],
    extra: "The Accra Goods Market was listed at Enclave Gardens in December 2023.",
    button: "Plan a market",
    others: ["corporate", "weddings"],
  },
};

export const eventList = Object.values(eventPages);

export const site = {
  menu: "Menu",
  plan: "Plan your event",
  links: [
    { href: "/events", text: "Events" },
    { href: "/spaces", text: "Spaces" },
    { href: "/gallery", text: "Gallery" },
    { href: "/visit", text: "Visit" },
  ],
} as const;

/** A link to the planner with an event already chosen. */
export const planHref = (event: EventType) => `/?event=${event}#planner`;

export const notFoundPage = {
  headline: "This page is not here",
  line: "The link may be old. You can start again from the home page.",
  link: "Go to the home page",
};

export const eventsPage = {
  headline: "What are you bringing together?",
  line: "Pick the closest one. You can change everything in the planner.",
  other: { name: "Something else", card: "Tell us what it is, and start from the empty space." },
  home: "Home",
  setUp: "How this is set up",
  settle: "Settle these before you ask",
  spaces: "Compare the spaces",
};

export const spacesPage = {
  headline: "Garden, hall, or both",
  line: "Choose an event and see it in each space, side by side.",
  garden: {
    heading: "The garden",
    text: "For ceremonies, markets and evenings under the lights. Think about sun, rain and how far the sound carries.",
  },
  hall: {
    heading: "The hall",
    text: "For talks, screens and dinners that should not depend on the weather. Think about where people queue and how they move between tables.",
  },
  both: {
    heading: "One day, two spaces",
    text: "A wedding could start in the garden and move into the hall for dinner. Ask whether both are free on your date.",
  },
  note: "Illustration only, not the real floor plan. The venue will confirm sizes and what fits.",
};

export const galleryPage = {
  headline: "The best photos are already yours",
  line: "This page is ready for the venue's own pictures. Each space below says which photo would work best.",
  label: "Your photo here",
  garden: {
    heading: "Garden",
    photos: ["The garden by day", "The garden after dark, lights on", "A table, close up"],
  },
  hall: {
    heading: "Hall",
    photos: ["The hall, empty and wide", "The hall set for a wedding", "The stage from the back row"],
  },
  events: {
    heading: "Events",
    photos: ["A couple arriving", "A market from above", "Guests on the dance floor"],
  },
} as const;

export const visitPage = {
  headline: "Come and see it",
  questionsHeading: "Questions people ask first",
  questionsLine: "The answers come from the venue. These are the ones worth having ready.",
  questions: [
    "How many guests fit in the garden, and in the hall?",
    "What is included in the price?",
    "Can we bring our own caterer and decorator?",
    "Where do guests park?",
    "What happens if it rains?",
    "How do we hold a date, and is there a deposit?",
  ],
  answer: "The venue will answer this.",
};

export const homeSections = {
  events: { heading: "Four ways to use the space", link: "See all events" },
  spaces: {
    heading: "Garden, hall, or a day that uses both",
    line: "Start outside and finish indoors, or keep everyone in one place.",
    link: "Compare the spaces",
  },
  guests: {
    heading: "What guests mention",
    list: [
      "A neat, well-kept place",
      "Clean washrooms",
      "A team that helps during the event",
      "A quiet part of East Legon, near the airport and shops",
    ],
    note: "From five Google reviews read on 29\u00a0December\u00a02026, in our own words.",
  },
  gallery: { heading: "Your photos would go here", link: "See the gallery layout" },
  visit: {
    heading: "Come and see it",
    line: "Call first, so someone is free to show you around.",
    link: "Hours and directions",
  },
};
