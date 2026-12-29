import { project } from "@/lib/scene";

type Point = [col: number, row: number, height?: number];

const round = (n: number) => Math.round(n * 10) / 10;

/** A tile position, lifted off the floor by `height` drawing units. */
export function at(col: number, row: number, height = 0): { x: number; y: number } {
  const { x, y } = project(col, row);
  return { x: round(x), y: round(y - height) };
}

/** Moves something drawn at tile 0,0 to another tile. */
export function moveTo(col: number, row: number): string {
  return `translate(${round((col - row) * 28)} ${round((col + row) * 14)})`;
}

export const points = (list: Point[]) =>
  list.map((p) => { const { x, y } = at(...p); return `${x},${y}`; }).join(" ");

export function Shape({ on, fill, className, opacity }: {
  on: Point[]; fill: string; className?: string; opacity?: number;
}) {
  return <polygon points={points(on)} fill={fill} className={className} opacity={opacity} />;
}

/** A flat-shaded box: its top, the side facing left and the side facing right. */
export function Box({ col, row, w, d, h, base = 0, top, left, right }: {
  col: number; row: number; w: number; d: number; h: number; base?: number;
  top: string; left: string; right: string;
}) {
  const c = col + w, r = row + d, t = base + h;
  return (
    <>
      <Shape on={[[col, r, t], [c, r, t], [c, r, base], [col, r, base]]} fill={left} />
      <Shape on={[[c, r, t], [c, row, t], [c, row, base], [c, r, base]]} fill={right} />
      <Shape on={[[col, row, t], [c, row, t], [c, r, t], [col, r, t]]} fill={top} />
    </>
  );
}
