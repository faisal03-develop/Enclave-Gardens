import type { Draft, Enquiry } from "./types";

// Shared by the unit tests only.
export const today = "2027-01-12";

export const ok: Draft = {
  eventType: "wedding",
  otherEvent: "",
  guests: 120,
  space: "garden",
  date: "2027-02-20",
  name: "Test",
  phone: "+233 20 000 0000",
};

export const enq = (over: Partial<Enquiry> = {}): Enquiry => ({ ...ok, id: "x", status: "new", sample: false, ...over });
