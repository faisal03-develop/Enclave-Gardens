import { galleryPage } from "@/content/pages";

// Simple line drawings of the photo each frame is waiting for. All coordinates are drawing units.

const round = (n: number) => Math.round(n * 10) / 10;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const tree = (x: number, y: number, r: number) => (
  <g key={`${x}-${y}`}>
    <circle cx={x} cy={y - r * 2} r={r} />
    <path d={`M${x} ${y}v${-r * 2}M${x} ${y - r}l${r * 0.45} ${-r * 0.5}`} />
  </g>
);

/** A round table seen from the side, with a cloth to the floor. */
const table = (x: number, y: number, w: number) => (
  <g key={`${x}-${y}`} fill="var(--card)">
    <path d={`M${x - w / 2} ${y - w * 0.55}l${w * 0.06} ${w * 0.5}q${w * 0.44} ${w * 0.16} ${w * 0.88} 0l${w * 0.06} ${-w * 0.5}`} />
    <ellipse cx={x} cy={y - w * 0.55} rx={w / 2} ry={w * 0.13} />
  </g>
);

/** A person: a head, and one line for the shoulders and body. */
const person = (x: number, y: number, h: number) => (
  <g key={`${x}-${y}`} fill="var(--card)">
    <circle cx={x} cy={y - h * 0.86} r={h * 0.1} />
    <path d={`M${x - h * 0.17} ${y}V${y - h * 0.5}q0 ${-h * 0.2} ${h * 0.17} ${-h * 0.2}t${h * 0.17} ${h * 0.2}V${y}`} />
  </g>
);

/** Bulbs hanging on a wire that sags between two points. */
function Lights({ from, to, sag, bulbs }: { from: [number, number]; to: [number, number]; sag: number; bulbs: number }) {
  const [x1, y1] = from, [x2, y2] = to;
  return (
    <>
      <path d={`M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + sag * 2} ${x2} ${y2}`} />
      {range(bulbs).map((i) => {
        const t = (i + 0.5) / bulbs;
        return <circle key={i} cx={round(x1 + (x2 - x1) * t)} cy={round(y1 + (y2 - y1) * t + 4 * sag * t * (1 - t) + 5)} r={4} />;
      })}
    </>
  );
}

/** A room seen straight on: the back wall, and the lines that run towards you. */
const room = (w: number, h: number, x: number, top: number, floor: number) => (
  <path d={`M${x} ${top}H${w - x}V${floor}H${x}ZM0 0L${x} ${top}M${w} 0L${w - x} ${top}M0 ${h}L${x} ${floor}M${w} ${h}L${w - x} ${floor}`} />
);

const drawings = {
  "The garden by day": {
    size: [480, 300],
    art: (
      <>
        <circle cx={390} cy={70} r={26} />
        <path d="M390 28v-14M390 126v-14M348 70h-14M446 70h-14M360 40l-10-10M430 110l-10-10M420 40l10-10M350 110l10-10" />
        <path d="M0 210Q120 180 240 204T480 192M0 246Q160 222 300 244T480 236" />
        {tree(80, 200, 34)}
        {tree(150, 194, 24)}
        {tree(300, 206, 30)}
      </>
    ),
  },
  "The garden after dark, lights on": {
    size: [260, 300],
    art: (
      <>
        <path d="M206 34a24 24 0 1 0 20 38a20 20 0 0 1-20-38z" />
        <path d="M26 258V96M234 258V118M0 258h260" />
        <Lights from={[26, 96]} to={[234, 118]} sag={22} bulbs={9} />
        <Lights from={[26, 134]} to={[234, 156]} sag={24} bulbs={9} />
        {table(86, 272, 74)}
        {table(176, 272, 74)}
      </>
    ),
  },
  "A table, close up": {
    size: [320, 300],
    art: (
      <>
        <ellipse cx={160} cy={204} rx={140} ry={62} />
        <path d="M20 204v50M300 204v50" />
        <path d="M144 196l-6-52h44l-6 52a16 6 0 0 1-32 0z" />
        <path d="M160 144v-34M150 144q-4-24-22-34M170 144q4-24 22-34" />
        <circle cx={160} cy={96} r={14} />
        <circle cx={122} cy={102} r={12} />
        <circle cx={198} cy={102} r={12} />
        <ellipse cx={78} cy={208} rx={34} ry={14} />
        <ellipse cx={78} cy={208} rx={20} ry={8} />
        <ellipse cx={242} cy={208} rx={34} ry={14} />
        <ellipse cx={242} cy={208} rx={20} ry={8} />
        <path fill="var(--card)" d="M112 246v-20M102 246h20M100 200h24q0 26-12 26t-12-26M214 246v-20M204 246h20M202 200h24q0 26-12 26t-12-26" />
      </>
    ),
  },
  "The hall, empty and wide": {
    size: [720, 270],
    art: (
      <>
        {room(720, 270, 170, 60, 180)}
        {range(5).map((i) => <path key={i} d={`M${200 + i * 68} 150V84h48v66zM${224 + i * 68} 84v66`} />)}
        <path d="M44 214V52l78 24v112zM598 188V76l78-24v162z" />
        <path d="M264 180L180 270M328 180l-28 90M392 180l28 90M456 180l84 90M116 210h488" />
      </>
    ),
  },
  "The hall set for a wedding": {
    size: [440, 300],
    art: (
      <>
        {room(440, 300, 96, 44, 178)}
        <path d="M176 178v-54a44 44 0 0 1 88 0v54M188 178v-54a32 32 0 0 1 64 0v54" />
        {[[178, 108], [194, 88], [220, 80], [246, 88], [262, 108]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={8} />)}
        <path d="M204 178L176 300M236 178l28 122" />
        {table(120, 220, 62)}
        {table(320, 220, 62)}
        {table(80, 284, 88)}
        {table(360, 284, 88)}
      </>
    ),
  },
  "The stage from the back row": {
    size: [320, 300],
    art: (
      <>
        <path d="M92 116V44h136v72zM40 150h240v26H40zM40 150l16-20h208l16 20" />
        <path d="M250 130v-26M244 104h12" />
        {range(5).map((i) => <path key={i} d={`M${46 + i * 48} 222v-18q0-8 8-8h20q8 0 8 8v18`} />)}
        {range(4).map((i) => <path key={i} d={`M${20 + i * 74} 300v-42q0-12 12-12h34q12 0 12 12v42`} />)}
      </>
    ),
  },
  "A couple arriving": {
    size: [250, 300],
    art: (
      <>
        <path d="M46 268V110a79 79 0 0 1 158 0v158M62 268V110a63 63 0 0 1 126 0v158M14 268h222" />
        {person(104, 268, 126)}
        {person(148, 268, 118)}
        <path d="M118 224q8 8 16 0" />
      </>
    ),
  },
  "A market from above": {
    size: [470, 300],
    art: (
      <>
        {[[34, 34], [184, 34], [334, 34], [34, 186], [184, 186], [334, 186]].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <path d={`M${x} ${y}h102v80h-102z`} />
            {range(5).map((i) => <path key={i} d={`M${x + 17 * (i + 1)} ${y}v80`} />)}
          </g>
        ))}
        {[[60, 142], [112, 156], [160, 140], [236, 154], [300, 142], [352, 158], [410, 144], [160, 74], [312, 222]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={6} />
        ))}
      </>
    ),
  },
  "Guests on the dance floor": {
    size: [320, 300],
    art: (
      <>
        <path d="M60 196h200l48 80H12zM110 196l-24 80M160 196v80M210 196l24 80M38 234h244" />
        {person(84, 246, 108)}
        {person(160, 262, 120)}
        {person(236, 246, 108)}
        <path d="M66 176L46 132M102 176l18-40M140 184l-22-50M180 184l22-50M218 176l-14-40M254 176l20-44" />
        <circle cx={160} cy={42} r={20} />
        <path d="M160 0v22M140 42h40M160 22q-16 20 0 40M160 22q16 20 0 40" />
      </>
    ),
  },
} as const;

export type Photo = keyof typeof drawings;

/** How wide a photo is for its height. A row that shares its width by this ratio has frames of equal height. */
export const ratioOf = (photo: Photo) => drawings[photo].size[0] / drawings[photo].size[1];

/** A planned place for one of the venue's own photos. */
export function PhotoFrame({ photo }: { photo: Photo }) {
  const { size, art } = drawings[photo];
  return (
    <figure>
      <div className="relative border border-line bg-card">
        <svg
          viewBox={`0 0 ${size[0]} ${size[1]}`}
          aria-hidden="true"
          className="block w-full text-quiet **:[vector-effect:non-scaling-stroke]"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <g opacity={0.75}>{art}</g>
        </svg>
        <p className="border-t border-line px-3 py-2 text-[0.9375rem] text-quiet">{galleryPage.label}</p>
      </div>
      <figcaption className="mt-2 font-semibold">{photo}</figcaption>
    </figure>
  );
}
