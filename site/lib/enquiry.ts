import { business } from "./business";
import type { Draft } from "./types";

export type FieldError = "event" | "dateMissing" | "dateRange" | "name" | "phone";

export const LAST_DAY = 730; // days after today

const accraDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: business.timezone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** YYYY-MM-DD at the venue, wherever the visitor is. */
export function todayInAccra(now = new Date()): string {
  const part = Object.fromEntries(accraDate.formatToParts(now).map(({ type, value }) => [type, value]));
  return `${part.year}-${part.month}-${part.day}`;
}

export function addDays(date: string, days: number): string {
  const day = new Date(`${date}T00:00:00Z`);
  day.setUTCDate(day.getUTCDate() + days);
  return day.toISOString().slice(0, 10);
}

/** What is wrong with the form, in the order the fields appear. */
export function validateDraft(draft: Draft, today: string): FieldError[] {
  const errors: FieldError[] = [];
  if (draft.eventType === "other" && !draft.otherEvent.trim()) errors.push("event");
  if (!draft.date) errors.push("dateMissing");
  else if (draft.date <= today || draft.date > addDays(today, LAST_DAY)) errors.push("dateRange");
  if (!draft.name.trim()) errors.push("name");
  const digits = draft.phone.replace(/\D/g, "").length;
  if (!/^[\d\s+()-]*$/.test(draft.phone) || digits < 8 || digits > 15) errors.push("phone");
  return errors;
}
