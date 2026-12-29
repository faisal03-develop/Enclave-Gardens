import { VisitDetails } from "@/components/VisitDetails";
import { copy } from "@/content/copy";
import { business } from "@/lib/business";

export default function Home() {
  return (
    <div data-light="dusk">
      <main>
        <div className="mx-auto max-w-page px-4 pt-4 lg:px-8 lg:pt-6">
          <p className="font-display text-lg lg:text-2xl">{business.name}</p>
          <h1 className="mt-2 font-display text-headline">{copy.headline}</h1>
          <p className="mt-2 text-quiet">{copy.line}</p>
        </div>
        <VisitDetails />
      </main>
      <footer className="mx-auto max-w-page px-4 pb-10 text-quiet lg:px-8">
        <p>{copy.footer.credit}</p>
      </footer>
    </div>
  );
}
