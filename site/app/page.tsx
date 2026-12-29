import { HomeSections } from "@/components/HomeSections";
import { Planner } from "@/components/Planner";
import { copy } from "@/content/copy";

export default function Home() {
  return (
    <Planner
      intro={
        <div className="mx-auto max-w-page px-4 pt-4 lg:px-8 lg:pt-6">
          {/* Two lines on phones from the start, so nothing jumps when the font arrives. */}
          <h1 className="font-display text-headline max-sm:max-w-[7.5em]">{copy.headline}</h1>
          <p className="mt-2 text-quiet">{copy.line}</p>
        </div>
      }
    >
      <HomeSections />
    </Planner>
  );
}
