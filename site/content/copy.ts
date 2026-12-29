import type { FieldError } from "@/lib/enquiry";
import { guestText } from "@/lib/scene";
import type { Draft, EventType, Light, Space, Status } from "@/lib/types";

export const spaceText: Record<Space, string> = { garden: "Garden", hall: "Hall", both: "Garden and hall" };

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
    otherEvent: "What are you planning?",
    date: "Date",
    name: "Your name",
    phone: "Phone number",
    submit: "Send sample enquiry",
    doneHeading: "Your sample enquiry is ready",
    doneLine: "This is a demo. Nothing was sent to the venue.",
    doneButton: "See it on the owner's screen",
    again: "Plan another event",
    errors: {
      event: "Tell us what you are planning.",
      dateMissing: "Choose a date.",
      dateRange: "Choose a date from tomorrow, up to two years ahead.",
      name: "Enter your name.",
      phone: "Enter a phone number with 8 to 15 digits.",
    } satisfies Record<FieldError, string>,
  },
  owner: {
    title: "Enquiries, a sample owner screen",
    heading: "Enquiries",
    line: "A sample of what the venue could see. Nothing here is a real booking.",
    own: "Just now, from this browser",
    sample: "Sample",
    statuses: { new: "New", held: "Held", booked: "Booked", declined: "Declined" } satisfies Record<Status, string>,
    actions: { hold: "Hold date", confirm: "Confirm booking", decline: "Decline", undo: "Undo" },
    clash: (space: Space, status: Status) =>
      `The ${spaceText[space].toLowerCase()} ${space === "both" ? "are" : "is"} already ${status} on this date. You can still continue.`,
    none: "Plan an event first, and your enquiry will appear here.",
    calendar: "Dates",
    previousMonth: "Previous month",
    nextMonth: "Next month",
    reset: "Clear and start again",
    back: "Back to the website",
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

/** The event in words. Empty for "Something else" until the visitor types it. */
export const eventText = (draft: Pick<Draft, "eventType" | "otherEvent">) =>
  draft.eventType === "other" ? draft.otherEvent.trim() : copy.event.choices[draft.eventType];

/** For example "Party, about 200 guests, garden and hall". */
export function summaryLine(draft: Pick<Draft, "eventType" | "otherEvent" | "guests" | "space">): string {
  const [first, ...rest] = [eventText(draft), guestText(draft.guests), spaceText[draft.space]].filter(Boolean);
  return [first, ...rest.map((part) => part.charAt(0).toLowerCase() + part.slice(1))].join(", ");
}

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
