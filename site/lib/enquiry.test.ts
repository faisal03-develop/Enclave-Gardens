import { expect, test } from "vitest";
import { addDays, todayInAccra, validateDraft } from "./enquiry";
import { ok, today } from "./fixtures";

test("today is the date in Accra, not on the visitor's phone", () => {
  expect(todayInAccra(new Date("2027-01-13T03:00:00+05:00"))).toBe("2027-01-12");
});
test("form rules", () => {
  expect(validateDraft(ok, today)).toEqual([]);
  expect(validateDraft({ ...ok, date: "" }, today)).toEqual(["dateMissing"]);
  expect(validateDraft({ ...ok, date: today }, today)).toEqual(["dateRange"]);
  expect(validateDraft({ ...ok, date: addDays(today, 1) }, today)).toEqual([]);
  expect(validateDraft({ ...ok, date: addDays(today, 730) }, today)).toEqual([]);
  expect(validateDraft({ ...ok, date: addDays(today, 731) }, today)).toEqual(["dateRange"]);
  expect(validateDraft({ ...ok, name: "  ", phone: "123" }, today)).toEqual(["name", "phone"]);
  expect(validateDraft({ ...ok, eventType: "other", otherEvent: " " }, today)).toEqual(["event"]);
});
test("a phone number may hold spaces, plus, dashes and brackets, but no letters", () => {
  const errors = (phone: string) => validateDraft({ ...ok, phone }, today);
  expect(errors("+233 (20) 000-0000")).toEqual([]);
  expect(errors("12345678")).toEqual([]);
  expect(errors("1234567")).toEqual(["phone"]);
  expect(errors("1234567890123456")).toEqual(["phone"]);
  expect(errors("call 12345678")).toEqual(["phone"]);
});
