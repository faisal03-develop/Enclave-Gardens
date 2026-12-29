import { sampleEnquiries } from "./bookings";
import type { Enquiry } from "./types";

const KEY = "enclave-demo";

// Storage can be blocked or full, so the latest list is also kept here.
// It wins over storage, which may still hold an older list after a failed save.
let memory: Enquiry[] | null = null;

function readStorage(): Enquiry[] | null {
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
    return Array.isArray(saved) ? saved : null;
  } catch {
    return null;
  }
}

export function loadEnquiries(today: string): Enquiry[] {
  return memory ?? readStorage() ?? sampleEnquiries(today);
}

export function saveEnquiries(all: Enquiry[]): void {
  memory = all;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    // The copy in memory still reaches the owner screen during this visit.
  }
}

export function resetEnquiries(today: string): Enquiry[] {
  memory = null;
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    // Nothing was stored, so there is nothing to clear.
  }
  return sampleEnquiries(today);
}
