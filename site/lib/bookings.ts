import { addDays } from "./enquiry";
import type { Enquiry, Space, Status } from "./types";

/** Four invented enquiries. The first two want the same garden on the same day. */
export function sampleEnquiries(today: string): Enquiry[] {
  const sample = (n: number, days: number, rest: Pick<Enquiry, "eventType" | "guests" | "space" | "status">): Enquiry => ({
    id: `sample-${n}`,
    name: `Sample customer ${n}`,
    phone: "",
    otherEvent: "",
    date: addDays(today, days),
    sample: true,
    ...rest,
  });
  return [
    sample(1, 18, { eventType: "party", guests: 160, space: "garden", status: "new" }),
    sample(2, 18, { eventType: "wedding", guests: 220, space: "both", status: "booked" }),
    sample(3, 25, { eventType: "corporate", guests: 80, space: "hall", status: "held" }),
    sample(4, 39, { eventType: "market", guests: 320, space: "garden", status: "new" }),
  ];
}

const overlap = (a: Space, b: Space) => a === b || a === "both" || b === "both";

/** Another enquiry that already has this date and space. */
export function findClash(all: Enquiry[], target: Enquiry): Enquiry | null {
  return (
    all.find(
      (other) =>
        other.id !== target.id &&
        other.date === target.date &&
        (other.status === "held" || other.status === "booked") &&
        overlap(other.space, target.space),
    ) ?? null
  );
}

export function setStatus(all: Enquiry[], id: string, status: Status): Enquiry[] {
  return all.map((enquiry) => (enquiry.id === id ? { ...enquiry, status } : enquiry));
}
