export type EventType = "wedding" | "party" | "corporate" | "market" | "other";
export type Space = "garden" | "hall" | "both";
export type Light = "dusk" | "day";
export type Status = "new" | "held" | "booked" | "declined";

export interface Draft {
  eventType: EventType;
  otherEvent: string; // used only when eventType is "other"
  guests: number; // 20 to 320, where 320 means "300+"
  space: Space;
  date: string; // YYYY-MM-DD
  name: string;
  phone: string;
}

export interface Enquiry extends Draft {
  id: string;
  status: Status;
  sample: boolean;
}

export interface SceneItem {
  kind: "table" | "chairRow" | "stall" | "stage" | "aisle" | "openFloor";
  col: number; // near corner, in tiles
  row: number;
  w: number; // footprint, in tiles
  d: number;
}
