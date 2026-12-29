import { expect, test } from "vitest";
import { findClash, sampleEnquiries, setStatus } from "./bookings";
import { enq, today } from "./fixtures";

test("clashes need the same date, an overlapping space and a held or booked status", () => {
  const target = enq({ id: "a", space: "both" });
  expect(findClash([target], target)).toBeNull();
  expect(findClash([target, enq({ id: "b", space: "hall", status: "held" })], target)?.id).toBe("b");
  expect(findClash([target, enq({ id: "b", space: "hall", status: "new" })], target)).toBeNull();
  expect(findClash([target, enq({ id: "b", space: "hall", status: "declined" })], target)).toBeNull();
  expect(findClash([target, enq({ id: "b", status: "booked", date: "2027-02-21" })], target)).toBeNull();
  const garden = enq({ id: "a", space: "garden" });
  expect(findClash([garden, enq({ id: "b", space: "hall", status: "booked" })], garden)).toBeNull();
});
test("samples are safe and show a clash", () => {
  const s = sampleEnquiries(today);
  expect(s).toHaveLength(4);
  expect(s.every((e) => e.sample && e.date > today && e.name.startsWith("Sample customer") && e.phone === "")).toBe(true);
  expect(s.some((e) => e.status === "new" && findClash(s, e)?.status === "booked")).toBe(true);
});
test("a status change touches one enquiry and leaves the old list alone", () => {
  const before = [enq({ id: "a" }), enq({ id: "b" })];
  expect(setStatus(before, "b", "held").map((e) => e.status)).toEqual(["new", "held"]);
  expect(before[1].status).toBe("new");
});
