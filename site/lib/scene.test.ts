import { expect, test } from "vitest";
import { guestLevel, guestText, lightFor, project, sceneItems } from "./scene";
import type { EventType, SceneItem } from "./types";

test("light follows the event", () => {
  expect((["wedding", "party", "corporate", "market", "other"] as const).map(lightFor))
    .toEqual(["dusk", "dusk", "day", "day", "day"]);
});
test("guest levels and text", () => {
  expect([20, 80, 100, 140, 160, 200, 220, 260, 280, 320].map(guestLevel)).toEqual([1, 1, 2, 2, 3, 3, 4, 4, 5, 5]);
  expect(guestText(120)).toBe("About 120 guests");
  expect(guestText(320)).toBe("300+ guests");
});
test("item counts follow the table in section 6", () => {
  const count = (e: EventType, kind: SceneItem["kind"]) =>
    [80, 140, 200, 260, 320].map((g) => sceneItems(e, g).filter((i) => i.kind === kind).length);
  expect(count("wedding", "table")).toEqual([4, 6, 8, 10, 12]);
  expect(count("party", "table")).toEqual([4, 6, 8, 10, 12]);
  expect(count("corporate", "chairRow")).toEqual([2, 3, 4, 5, 6]);
  expect(count("market", "stall")).toEqual([4, 6, 8, 10, 12]);
  expect(count("market", "stage")).toEqual([0, 0, 0, 0, 0]);
  expect(sceneItems("other", 120)).toEqual([]);
});
test("items stay on the floor and never overlap", () => {
  for (const e of ["wedding", "party", "corporate", "market"] as const)
    for (let g = 20; g <= 320; g += 20) {
      const items = sceneItems(e, g);
      for (const i of items) {
        expect(i.col).toBeGreaterThanOrEqual(0);
        expect(i.row).toBeGreaterThanOrEqual(0);
        expect(i.col + i.w).toBeLessThanOrEqual(12);
        expect(i.row + i.d).toBeLessThanOrEqual(12);
      }
      items.forEach((a, n) => items.slice(n + 1).forEach((b) =>
        expect(a.col < b.col + b.w && b.col < a.col + a.w && a.row < b.row + b.d && b.row < a.row + a.d).toBe(false)));
    }
});
test("a higher level adds items and never moves the earlier ones", () => {
  for (const e of ["wedding", "party", "corporate", "market"] as const)
    for (let g = 40; g <= 320; g += 20)
      expect(sceneItems(e, g)).toEqual(expect.arrayContaining(sceneItems(e, g - 20)));
});
test("project maps the floor corners", () => {
  expect([project(0, 0), project(12, 0), project(0, 12), project(12, 12)])
    .toEqual([{ x: 400, y: 150 }, { x: 736, y: 318 }, { x: 64, y: 318 }, { x: 400, y: 486 }]);
});
