import { Fragment } from "react";
import type { EventType, SceneItem } from "@/lib/types";
import { Box, Shape, at, moveTo } from "./iso";

const TABLE = 2.4; // footprint of a table, chairs included
const SHADOW = "var(--s-shadow)";

/** One chair of a round table, `angle` around it. Its back faces outwards. */
function RoundTableChair({ angle }: { angle: number }) {
  const c = Math.cos(angle), r = Math.sin(angle), mid = TABLE / 2;
  const seat = { col: mid + c * 0.96 - 0.16, row: mid + r * 0.96 - 0.16, w: 0.32, d: 0.32 };
  const edge = (side: number, h: number): [number, number, number] =>
    [mid + c * 1.16 - r * 0.19 * side, mid + r * 1.16 + c * 0.19 * side, h];
  const back = <Shape on={[edge(-1, 23), edge(1, 23), edge(1, 9), edge(-1, 9)]} fill="var(--s-chair-back)" />;
  const isBehind = c + r < 0;
  return (
    <>
      {isBehind && back}
      <Box {...seat} h={12} top="var(--s-chair)" left="var(--s-chair-dark)" right="var(--s-chair-dark)" />
      {!isBehind && back}
    </>
  );
}

function Table({ cloth, side, children }: { cloth: string; side: string; children: React.ReactNode }) {
  const { x, y } = at(TABLE / 2, TABLE / 2);
  const angles = Array.from({ length: 6 }, (_, n) => (n * Math.PI) / 3 + 0.26);
  const isBehind = (a: number) => Math.cos(a) + Math.sin(a) < 0;
  return (
    <>
      <ellipse cx={x + 3} cy={y + 2} rx={42} ry={21} fill={SHADOW} opacity={0.3} />
      {angles.filter(isBehind).map((a) => <RoundTableChair key={a} angle={a} />)}
      <path d={`M${x - 31} ${y - 28}L${x - 33} ${y - 4}A33 16.5 0 0 0 ${x + 33} ${y - 4}L${x + 31} ${y - 28}Z`} fill={side} />
      <ellipse cx={x} cy={y - 28} rx={31} ry={15.5} fill={cloth} />
      {children}
      {angles.filter((a) => !isBehind(a)).map((a) => <RoundTableChair key={a} angle={a} />)}
    </>
  );
}

function RowChair() {
  return (
    <>
      <Box col={0} row={0} w={0.62} d={0.55} h={13} top="var(--s-seat)" left="var(--s-seat-dark)" right="var(--s-seat-dark)" />
      <Box col={0} row={0.55} w={0.62} d={0.1} h={28} top="var(--s-seat)" left="var(--s-seat)" right="var(--s-seat-dark)" />
    </>
  );
}

function Stall({ canopy }: { canopy: string }) {
  const stripes = 6, w = 2.4, wide = w / stripes;
  const post = (col: number, row: number, h: number) => (
    <Box col={col} row={row} w={0.09} d={0.09} h={h} top="var(--s-post)" left="var(--s-post)" right="var(--s-post)" />
  );
  const goods = ["var(--s-goods-a)", "var(--s-goods-b)", "var(--s-goods-c)", "var(--s-goods-a)", "var(--s-goods-b)"];
  return (
    <>
      <Shape on={[[0, 0.1], [2.5, 0.1], [2.5, 2.15], [0, 2.15]]} fill={SHADOW} opacity={0.28} />
      {post(0.05, 0.1, 60)}
      {post(2.25, 0.1, 60)}
      <Box col={0.15} row={0.85} w={2.1} d={0.8} h={20} top="var(--s-counter)" left="var(--s-counter-l)" right="var(--s-counter-r)" />
      {goods.map((fill, n) => {
        const { x, y } = at(0.42 + n * 0.39, 1.25, 24);
        return <circle key={n} cx={x} cy={y} r={5.5} fill={fill} />;
      })}
      {post(0.05, 1.8, 48)}
      {post(2.25, 1.8, 48)}
      {Array.from({ length: stripes }, (_, n) => {
        const a = n * wide, b = a + wide, fill = n % 2 ? "var(--s-canvas)" : canopy;
        return (
          <Fragment key={n}>
            <Shape on={[[a, 0, 66], [b, 0, 66], [b, 2, 50], [a, 2, 50]]} fill={fill} />
            <Shape on={[[a, 2, 50], [b, 2, 50], [b, 2, 41], [a, 2, 41]]} fill={fill} />
          </Fragment>
        );
      })}
      <Shape on={[[0, 2, 50], [2.4, 2, 50], [2.4, 2, 41], [0, 2, 41]]} fill={SHADOW} opacity={0.16} />
    </>
  );
}

const stallCanopies = ["var(--s-canopy-a)", "var(--s-canopy-b)", "var(--s-canopy-c)"];

/**
 * Shapes used many times. They are drawn once here and placed with <use>.
 * `id` belongs to one drawing, because several drawings can share a page.
 */
export function SceneDefs({ event, id }: { event: EventType; id: string }) {
  const table = at(TABLE / 2, TABLE / 2, 28);
  switch (event) {
    case "wedding":
      return (
        <defs>
          <g id={`${id}-table`}>
            <Table cloth="var(--s-cloth)" side="var(--s-cloth-side)">
              <circle cx={table.x - 6} cy={table.y - 3} r={5} fill="var(--s-bloom-leaf)" />
              <circle cx={table.x + 6} cy={table.y - 3} r={5} fill="var(--s-bloom-leaf)" />
              <circle cx={table.x - 3} cy={table.y - 7} r={5} fill="var(--s-bloom)" />
              <circle cx={table.x + 4} cy={table.y - 7} r={4.5} fill="var(--s-bloom-light)" />
            </Table>
          </g>
        </defs>
      );
    case "party":
      return (
        <defs>
          <g id={`${id}-table`}>
            <Table cloth="var(--s-party)" side="var(--s-party-side)">
              <circle cx={table.x} cy={table.y - 7} r={12} fill="var(--s-bulb)" opacity={0.3} />
              <path d={`M${table.x - 4} ${table.y}v-11h8v11z`} fill="var(--s-bulb)" />
            </Table>
          </g>
        </defs>
      );
    case "corporate":
      return (
        <defs>
          <g id={`${id}-chairs`}>
            {Array.from({ length: 10 }, (_, n) => (
              <g key={n} transform={moveTo(n < 5 ? 0.1 + n * 0.92 : 5.62 + (n - 5) * 0.92, 0.1)}><RowChair /></g>
            ))}
          </g>
        </defs>
      );
    case "market":
      return (
        <defs>
          {stallCanopies.map((canopy, n) => (
            <g key={n} id={`${id}-stall-${n}`}><Stall canopy={canopy} /></g>
          ))}
        </defs>
      );
    case "other":
      return null;
  }
}

function WeddingArch() {
  const steps = Array.from({ length: 19 }, (_, n) => (n / 18) * Math.PI);
  const arch = steps.map((a) => at(6 - Math.cos(a) * 1.35, 0.7, 48 + Math.sin(a) * 34));
  const first = at(4.65, 0.7, 14), last = at(7.35, 0.7, 14);
  return (
    <>
      <polyline
        points={[first, ...arch, last].map(({ x, y }) => `${x},${y}`).join(" ")}
        fill="none" stroke="var(--s-bloom-leaf)" strokeWidth={7} strokeLinejoin="round"
      />
      {arch.map(({ x, y }, n) => (
        <circle key={n} cx={x} cy={y} r={n % 2 ? 4.5 : 6} fill={n % 3 ? "var(--s-bloom-light)" : "var(--s-bloom)"} />
      ))}
    </>
  );
}

function Stage({ event }: { event: EventType }) {
  const wood = { top: "var(--s-stage)", left: "var(--s-stage-l)", right: "var(--s-stage-r)" };
  const speaker = { top: "var(--s-kit)", left: "var(--s-kit-l)", right: "var(--s-kit-r)" };
  return (
    <>
      <Shape on={[[3.5, 0.2], [8.7, 0.2], [8.7, 2.45], [3.5, 2.45]]} fill={SHADOW} opacity={0.28} />
      <Box col={5.2} row={2.2} w={1.6} d={0.2} h={7} {...wood} />
      <Box col={3.5} row={0.2} w={5} d={2} h={14} {...wood} />
      {event === "wedding" && <WeddingArch />}
      {event === "party" && (
        <>
          <Box col={3.8} row={0.6} w={0.7} d={0.7} h={42} base={14} {...speaker} />
          <Box col={5} row={0.8} w={2} d={0.7} h={18} base={14} top="var(--s-cloth)" left="var(--s-party)" right="var(--s-party-side)" />
          <Box col={7.5} row={0.6} w={0.7} d={0.7} h={42} base={14} {...speaker} />
        </>
      )}
      {event === "corporate" && (
        <>
          <Box col={4.4} row={0.4} w={2.7} d={0.1} h={50} base={24} {...speaker} />
          <Shape on={[[4.55, 0.5, 70], [6.95, 0.5, 70], [6.95, 0.5, 28], [4.55, 0.5, 28]]} fill="var(--s-screen)" />
          <Box col={7.4} row={1} w={0.55} d={0.45} h={24} base={14} {...speaker} />
        </>
      )}
    </>
  );
}

function OpenFloor({ item }: { item: SceneItem }) {
  const across = 6, down = 4, w = item.w / across, d = item.d / down;
  return (
    <>
      <Box {...item} h={3} top="var(--s-check-a)" left="var(--s-check-side)" right="var(--s-check-side)" />
      {Array.from({ length: across * down }, (_, n) => {
        const i = n % across, j = Math.floor(n / across);
        if ((i + j) % 2) return null;
        const c = item.col + i * w, r = item.row + j * d;
        return <Shape key={n} on={[[c, r, 3], [c + w, r, 3], [c + w, r + d, 3], [c, r + d, 3]]} fill="var(--s-check-b)" />;
      })}
    </>
  );
}

function Item({ item, event, id }: { item: SceneItem; event: EventType; id: string }) {
  switch (item.kind) {
    case "stage":
      return <Stage event={event} />;
    case "openFloor":
      return <OpenFloor item={item} />;
    case "aisle":
      return (
        <Shape
          on={[[item.col, item.row], [item.col + item.w, item.row], [item.col + item.w, item.row + item.d], [item.col, item.row + item.d]]}
          fill="var(--s-runner)"
        />
      );
    case "table":
      return <use href={`#${id}-table`} transform={moveTo(item.col, item.row)} />;
    case "chairRow":
      return <use href={`#${id}-chairs`} transform={moveTo(item.col, item.row)} />;
    case "stall":
      return <use href={`#${id}-stall-${Math.round(item.col / 2.8 + item.row / 4) % 3}`} transform={moveTo(item.col, item.row)} />;
  }
}

export function SceneItems({ items, event, id, fade }: { items: SceneItem[]; event: EventType; id: string; fade: boolean }) {
  return items.map((item) => (
    <g key={`${event}-${item.kind}-${item.col}-${item.row}`} data-kind={item.kind} className={fade ? "arrive" : undefined}>
      <Item item={item} event={event} id={id} />
    </g>
  ));
}
