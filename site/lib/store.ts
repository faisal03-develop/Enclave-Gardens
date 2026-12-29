import { sampleEnquiries } from "./bookings";
import type { Enquiry } from "./types";

const KEY = "enclave-demo";

// Storage can be blocked or full, so the latest list is also kept here.
// It wins over storage, which may still hold an older list after a failed save.
let memory: Enquiry[] | null = null;
const listeners = new Set<() => void>();

function readStorage(): Enquiry[] | null {
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
    return Array.isArray(saved) ? saved : null;
  } catch {
    return null;
  }
}

function keep(all: Enquiry[]) {
  memory = all;
  listeners.forEach((listener) => listener());
}

export function loadEnquiries(today: string): Enquiry[] {
  memory ??= readStorage() ?? sampleEnquiries(today);
  return memory;
}

export function saveEnquiries(all: Enquiry[]): void {
  keep(all);
  try {
    sessionStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    // The copy in memory still reaches the owner screen during this visit.
  }
}

export function resetEnquiries(today: string): Enquiry[] {
  const samples = sampleEnquiries(today);
  keep(samples);
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    // Nothing was stored, so there is nothing to clear.
  }
  return samples;
}

/** Tells a screen when the list changes. Returns a function that stops it. */
export function watchEnquiries(listener: () => void): () => void {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}
