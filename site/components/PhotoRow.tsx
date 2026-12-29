import { PhotoFrame, ratioOf, type Photo } from "./PhotoFrame";

/**
 * Frames of different widths and one height. On phones the widest takes a line of its own.
 * `wideFirst` keeps that line on larger screens too.
 */
export function PhotoRow({ photos, wideFirst = false }: { photos: readonly Photo[]; wideFirst?: boolean }) {
  const widest = [...photos].sort((a, b) => ratioOf(b) - ratioOf(a))[0];
  return (
    <ul className="flex flex-wrap items-start gap-x-4 gap-y-8 lg:gap-x-6">
      {photos.map((photo) => (
        <li
          key={photo}
          style={{ flexGrow: ratioOf(photo) }}
          className={`min-w-0 ${photo !== widest ? "basis-0" : wideFirst ? "basis-full" : "basis-full max-sm:-order-1 sm:basis-0"}`}
        >
          <PhotoFrame photo={photo} />
        </li>
      ))}
    </ul>
  );
}
