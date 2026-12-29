import { Planner } from "@/components/Planner";
import { VisitDetails } from "@/components/VisitDetails";
import { copy } from "@/content/copy";

export default function Home() {
  return (
    <Planner
      intro={
        <div className="mx-auto max-w-page px-4 pt-4 lg:px-8 lg:pt-6">
          <h1 className="font-display text-headline">{copy.headline}</h1>
          <p className="mt-2 text-quiet">{copy.line}</p>
        </div>
      }
    >
      <VisitDetails />
    </Planner>
  );
}
