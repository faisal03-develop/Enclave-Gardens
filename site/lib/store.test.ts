import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { enq, today } from "./fixtures";

// A fresh copy each time stands in for a page reload, which empties the memory.
let store: typeof import("./store");
const reload = async () => {
  vi.resetModules();
  store = await import("./store");
};
beforeEach(reload);
afterEach(() => vi.unstubAllGlobals());

const working = (saved: Record<string, string> = {}) => ({
  getItem: (key: string) => saved[key] ?? null,
  setItem: (key: string, value: string) => void (saved[key] = value),
  removeItem: (key: string) => void delete saved[key],
});

test("saving survives blocked storage", () => {
  vi.stubGlobal("sessionStorage", {
    getItem() { throw new Error("blocked"); },
    setItem() { throw new Error("blocked"); },
    removeItem() { throw new Error("blocked"); },
  });
  store.saveEnquiries([enq({ id: "mine" })]);
  expect(store.loadEnquiries(today).map((e) => e.id)).toEqual(["mine"]);
  expect(store.resetEnquiries(today)).toHaveLength(4);
});
test("full storage does not bring back an older list", () => {
  const old = JSON.stringify([enq({ id: "old" })]);
  vi.stubGlobal("sessionStorage", {
    ...working({ "enclave-demo": old }),
    setItem() { throw new Error("full"); },
  });
  store.saveEnquiries([enq({ id: "mine" })]);
  expect(store.loadEnquiries(today).map((e) => e.id)).toEqual(["mine"]);
});
test("a reload keeps the enquiry, and a reset forgets it", async () => {
  vi.stubGlobal("sessionStorage", working());
  store.saveEnquiries([enq({ id: "mine" })]);
  await reload();
  expect(store.loadEnquiries(today).map((e) => e.id)).toEqual(["mine"]);
  store.resetEnquiries(today);
  await reload();
  expect(store.loadEnquiries(today).every((e) => e.sample)).toBe(true);
});
test("unreadable saved text counts as empty", async () => {
  for (const bad of ["not json", "{}", "null"]) {
    vi.stubGlobal("sessionStorage", working({ "enclave-demo": bad }));
    await reload();
    expect(store.loadEnquiries(today)).toHaveLength(4);
  }
});
