import { useId } from "react";
import { sceneLabel } from "@/content/copy";
import { lightFor, sceneItems } from "@/lib/scene";
import type { EventType } from "@/lib/types";
import { Box, Shape, at, points } from "./iso";
import { SceneDefs, SceneItems } from "./SceneItems";

type Spot = [col: number, row: number];

/** Garden ground: a little wider than the 12 by 12 floor, so the hedge and trees stand on it. */
const NEAR = -1.9, FAR = 12.2, BANDS = 10;

const trees: { spot: Spot; size: number }[] = [
  { spot: [-1.25, 0.9], size: 1.1 },
  { spot: [-1.2, 4.7], size: 0.9 },
  { spot: [5.2, -1.2], size: 1.05 },
  { spot: [-1.2, 10.3], size: 1.15 },
  { spot: [10.5, -1.2], size: 0.9 },
];

function Tree({ spot, size }: { spot: Spot; size: number }) {
  const { x, y } = at(...spot);
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <ellipse rx={24} ry={11} fill="var(--s-shadow)" opacity={0.28} />
      <path d="M-4 0 -3-40h6L4 0z" fill="var(--s-trunk)" />
      <circle cy={-60} r={30} fill="var(--s-leaf)" />
      <circle cx={-17} cy={-46} r={19} fill="var(--s-leaf)" />
      <circle cx={17} cy={-45} r={18} fill="var(--s-leaf)" />
      <circle cx={-9} cy={-68} r={16} fill="var(--s-leaf-lit)" />
    </g>
  );
}

type Pole = [col: number, row: number, height: number];
const poles: Record<"back" | "leftMid" | "left" | "rightMid" | "right", Pole> = {
  back: [-0.4, -0.4, 124],
  leftMid: [-0.4, 6, 134],
  left: [-0.4, 12, 146],
  rightMid: [6, -0.4, 134],
  right: [12, -0.4, 146],
};

/** A sagging wire with bulbs between the tops of two poles. */
function StringLights({ from, to, sag, bulbs }: { from: Pole; to: Pole; sag: number; bulbs: number }) {
  const a = at(...from), b = at(...to);
  const on = (t: number) => ({
    x: Math.round(a.x + (b.x - a.x) * t),
    y: Math.round(a.y + (b.y - a.y) * t + 4 * sag * t * (1 - t)),
  });
  return (
    <>
      <path
        d={`M${a.x} ${a.y}Q${(a.x + b.x) / 2} ${(a.y + b.y) / 2 + sag * 2} ${b.x} ${b.y}`}
        fill="none" stroke="var(--s-wire)" strokeWidth={1.5}
      />
      {Array.from({ length: bulbs }, (_, n) => {
        const { x, y } = on((n + 0.5) / bulbs);
        return (
          <g key={n}>
            <circle cx={x} cy={y + 4} r={10} fill="var(--s-bulb)" className="lit" fillOpacity={0.25} />
            <circle cx={x} cy={y + 4} r={4} fill="var(--s-bulb)" />
          </g>
        );
      })}
    </>
  );
}

/** Warm light lying on the floor, shown only at dusk. Kept clear of the floor's edges. */
function LightPools() {
  const { x, y } = at(5.7, 5.7);
  return [224, 150].map((size) => (
    <ellipse key={size} cx={x} cy={y} rx={size} ry={size / 2} fill="var(--s-pool)" className="lit" fillOpacity={0.24} />
  ));
}

function Garden({ children }: { children: React.ReactNode }) {
  const band = (FAR - NEAR) / BANDS;
  const hedge = { h: 20, top: "var(--s-hedge)", left: "var(--s-hedge-l)", right: "var(--s-hedge-r)" };
  return (
    <>
      <Box col={NEAR} row={NEAR} w={FAR - NEAR} d={FAR - NEAR} h={14} base={-14} top="var(--s-grass-a)" left="var(--s-soil-l)" right="var(--s-soil-r)" />
      {Array.from({ length: BANDS / 2 }, (_, n) => {
        const r = NEAR + (n * 2 + 1) * band;
        return <Shape key={n} on={[[NEAR, r], [FAR, r], [FAR, r + band], [NEAR, r + band]]} fill="var(--s-grass-b)" />;
      })}
      <LightPools />
      {trees.map((tree) => <Tree key={tree.spot.join()} {...tree} />)}
      <Box col={-0.65} row={-0.65} w={FAR + 0.65} d={0.5} {...hedge} />
      <Box col={-0.65} row={-0.65} w={0.5} d={FAR + 0.65} {...hedge} />
      {Object.values(poles).map((pole) => {
        const foot = at(pole[0], pole[1]), top = at(...pole);
        return <line key={pole.join()} x1={foot.x} y1={foot.y} x2={top.x} y2={top.y} stroke="var(--s-pole)" strokeWidth={4} />;
      })}
      <StringLights from={poles.left} to={poles.leftMid} sag={16} bulbs={6} />
      <StringLights from={poles.leftMid} to={poles.back} sag={16} bulbs={6} />
      <StringLights from={poles.back} to={poles.rightMid} sag={16} bulbs={6} />
      <StringLights from={poles.rightMid} to={poles.right} sag={16} bulbs={6} />
      {children}
      <StringLights from={poles.leftMid} to={poles.rightMid} sag={20} bulbs={10} />
      <StringLights from={poles.left} to={poles.right} sag={30} bulbs={17} />
    </>
  );
}

const WALL = 128;
/** Beams resting on the two walls. `lamps` are positions along each beam, 0 to 1. */
const beams = [
  { reach: 4.4, lamps: [0.28, 0.72] },
  { reach: 9.2, lamps: [0.07, 0.35, 0.6, 0.93] },
];

function Window({ on, start }: { on: "left" | "right"; start: number }) {
  const w = 1.5;
  // The left wall runs along the rows, the right wall along the columns.
  const p = (along: number, h: number): [number, number, number] => (on === "left" ? [0, along, h] : [along, 0, h]);
  const pane = (a: number, b: number, low: number, high: number): [number, number, number][] =>
    [p(a, high), p(b, high), p(b, low), p(a, low)];
  const mid = start + w / 2;
  return (
    <>
      <Shape on={pane(start - 0.13, start + w + 0.13, 20, 110)} fill="var(--s-frame)" />
      <Shape on={pane(start, start + w, 24, 106)} fill="var(--s-sky)" />
      <Shape on={pane(start, start + w, 24, 50)} fill="var(--s-horizon)" />
      <Shape on={pane(mid - 0.05, mid + 0.05, 24, 106)} fill="var(--s-frame)" />
      <Shape on={pane(start, start + w, 76, 79)} fill="var(--s-frame)" />
    </>
  );
}

function Beam({ reach, lamps }: { reach: number; lamps: number[] }) {
  const a = at(0, reach, WALL), b = at(reach, 0, WALL);
  return (
    <>
      {lamps.map((t) => <Lamp key={t} x={Math.round(a.x + (b.x - a.x) * t)} top={a.y} />)}
      <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--s-beam)" strokeWidth={6} />
    </>
  );
}

function Lamp({ x, top }: { x: number; top: number }) {
  const y = top + 14;
  return (
    <>
      <line x1={x} y1={top} x2={x} y2={y} stroke="var(--s-shade)" strokeWidth={2} />
      <circle cx={x} cy={y + 14} r={26} fill="var(--s-bulb)" className="lit" fillOpacity={0.2} />
      <ellipse cx={x} cy={y + 14} rx={12} ry={6} fill="var(--s-bulb)" />
      <path d={`M${x - 16} ${y + 14}A16 16 0 0 1 ${x + 16} ${y + 14}Z`} fill="var(--s-shade)" />
    </>
  );
}

function Hall({ children }: { children: React.ReactNode }) {
  const windows = [1, 3.85, 6.7, 9.55];
  const lines = Array.from({ length: 11 }, (_, n) => n + 1);
  return (
    <>
      <Box col={0} row={0} w={12} d={12} h={14} base={-14} top="var(--s-floor)" left="var(--s-base-l)" right="var(--s-base-r)" />
      {lines.map((n) => (
        <g key={n} stroke="var(--s-floor-line)" strokeWidth={1} fill="none">
          <polyline points={points([[n, 0], [n, 12]])} />
          <polyline points={points([[0, n], [12, n]])} />
        </g>
      ))}
      {windows.map((n) => (
        <Shape key={n} on={[[0.6, n + 0.5], [0.6, n + 2], [3.6, n + 2.4], [3.6, n + 0.9]].filter(([, r]) => r <= 12) as [number, number][]} fill="var(--s-daylight)" className="sunlit" />
      ))}
      <LightPools />
      <Shape on={[[0, 0, WALL], [0, 12, WALL], [0, 12], [0, 0]]} fill="var(--s-wall-l)" />
      <Shape on={[[0, 0, WALL], [12, 0, WALL], [12, 0], [0, 0]]} fill="var(--s-wall-r)" />
      <Shape on={[[0, 0, WALL], [0, 12, WALL], [-0.3, 12, WALL], [-0.3, -0.3, WALL], [12, -0.3, WALL], [12, 0, WALL]]} fill="var(--s-wall-top)" />
      <Shape on={[[0, 0, 7], [0, 12, 7], [0, 12], [0, 0]]} fill="var(--s-frame)" />
      <Shape on={[[0, 0, 7], [12, 0, 7], [12, 0], [0, 0]]} fill="var(--s-frame)" />
      {windows.map((n) => (
        <g key={n}>
          <Window on="left" start={n} />
          <Window on="right" start={n} />
        </g>
      ))}
      <Beam {...beams[0]} />
      {children}
      <Beam {...beams[1]} />
    </>
  );
}

export function EventScene({ event, guests, view, fade = false }: {
  event: EventType;
  guests: number;
  view: "garden" | "hall";
  /** Fade items in as they arrive. Off for the first view, so nothing waits to appear. */
  fade?: boolean;
}) {
  const id = useId();
  const Place = view === "garden" ? Garden : Hall;
  return (
    <svg viewBox="0 0 800 560" role="img" aria-label={sceneLabel(event, view, lightFor(event))} className="scene block w-full">
      <SceneDefs event={event} id={id} />
      <g key={view} className={fade ? "arrive" : undefined}>
        <Place>
          <SceneItems items={sceneItems(event, guests)} event={event} id={id} fade={fade} />
        </Place>
      </g>
    </svg>
  );
}
