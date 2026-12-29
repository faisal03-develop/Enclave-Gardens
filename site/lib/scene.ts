import type { EventType, Light, SceneItem } from "./types";

type Level = 1 | 2 | 3 | 4 | 5;
type Spot = [col: number, row: number];

export const MAX_GUESTS = 320; // shown as "300+"

export function lightFor(event: EventType): Light {
  return event === "wedding" || event === "party" ? "dusk" : "day";
}

export function guestLevel(guests: number): Level {
  if (guests <= 80) return 1;
  if (guests <= 140) return 2;
  if (guests <= 200) return 3;
  if (guests <= 260) return 4;
  return 5;
}

export function guestText(guests: number): string {
  return guests >= MAX_GUESTS ? "300+ guests" : `About ${guests} guests`;
}

/** Tile position to drawing position, seen from a raised corner. */
export function project(col: number, row: number): { x: number; y: number } {
  return { x: 400 + (col - row) * 28, y: 150 + (col + row) * 14 };
}

const stage: SceneItem = { kind: "stage", col: 3.5, row: 0.2, w: 5, d: 2 };

// Each list is in the order things arrive as the guest level rises.
const weddingTables: Spot[] = [
  [2.9, 3], [6.7, 3], [2.9, 6], [6.7, 6],
  [2.9, 9], [6.7, 9],
  [0.3, 3], [9.3, 3],
  [0.3, 6], [9.3, 6],
  [0.3, 9], [9.3, 9],
];
const partyTables: Spot[] = [
  [0.3, 3.3], [9.3, 3.3], [0.3, 6.2], [9.3, 6.2],
  [3.3, 6.4], [6.3, 6.4],
  [0.3, 9.1], [9.3, 9.1],
  [0.3, 0.4], [9.3, 0.4],
  [3.3, 9.1], [6.3, 9.1],
];
const chairRows: Spot[] = [0, 1, 2, 3, 4, 5].map((n) => [1, 3.2 + n * 1.45]);
const stalls: Spot[] = [
  [3.4, 0.8], [6.2, 0.8], [3.4, 4.8], [6.2, 4.8],
  [3.4, 8.8], [6.2, 8.8],
  [0.6, 0.8], [9, 0.8],
  [0.6, 4.8], [9, 4.8],
  [0.6, 8.8], [9, 8.8],
];

const place = (spots: Spot[], count: number, item: Pick<SceneItem, "kind" | "w" | "d">): SceneItem[] =>
  spots.slice(0, count).map(([col, row]) => ({ ...item, col, row }));

const isFlat = (item: SceneItem) => item.kind === "aisle" || item.kind === "openFloor";
const depth = (item: SceneItem) => item.col + item.w / 2 + item.row + item.d / 2;

/** What stands on the floor, sorted back to front. Flat things lie under the rest. */
export function sceneItems(event: EventType, guests: number): SceneItem[] {
  const level = guestLevel(guests);
  const items: Record<EventType, () => SceneItem[]> = {
    wedding: () => [
      stage,
      { kind: "aisle", col: 5.5, row: 2.4, w: 1, d: 9.4 },
      ...place(weddingTables, 2 + level * 2, { kind: "table", w: 2.4, d: 2.4 }),
    ],
    party: () => [
      stage,
      { kind: "openFloor", col: 3.4, row: 2.6, w: 5.2, d: 3.4 },
      ...place(partyTables, 2 + level * 2, { kind: "table", w: 2.4, d: 2.4 }),
    ],
    corporate: () => [stage, ...place(chairRows, 1 + level, { kind: "chairRow", w: 10, d: 1 })],
    market: () => place(stalls, 2 + level * 2, { kind: "stall", w: 2.4, d: 2 }),
    other: () => [],
  };
  return items[event]().sort((a, b) => Number(isFlat(b)) - Number(isFlat(a)) || depth(a) - depth(b));
}
