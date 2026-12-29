import { copy } from "@/content/copy";
import { business, checkedOn, openingHours } from "@/lib/business";

export function VisitDetails() {
  return (
    <section aria-labelledby="visit" className="mx-auto max-w-page px-4 py-16 lg:px-8 lg:py-28">
      <h2 id="visit" className="font-display text-section">
        {copy.visit.heading}
      </h2>
      <div className="mt-6 grid gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
        <div>
          <a
            href={`tel:${business.phone}`}
            className="inline-flex min-h-11 items-center text-[clamp(1.75rem,7vw,3rem)] leading-tight font-semibold tabular-nums underline decoration-accent decoration-2 underline-offset-8"
          >
            {business.phone_display}
          </a>
          <p className="mt-6">{business.address}</p>
          <a
            href={business.map_url}
            className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4"
          >
            {copy.visit.directions}
          </a>
        </div>
        <div>
          <dl className="space-y-2">
            {openingHours().map(({ days, time }) => (
              <div key={days} className="flex flex-wrap justify-between gap-x-6">
                <dt>{days}</dt>
                <dd className="font-semibold tabular-nums">{time}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-quiet">{copy.visit.hoursNote}</p>
          <p className="mt-6 text-quiet">
            {copy.visit.rating(business.google.rating, business.google.reviews, checkedOn())}
          </p>
        </div>
      </div>
    </section>
  );
}
