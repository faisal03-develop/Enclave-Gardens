import Link from "next/link";
import { copy } from "@/content/copy";
import { eventList, homeSections as text } from "@/content/pages";
import { business, checkedOn } from "@/lib/business";
import { EventCard } from "./EventCard";
import { EventScene } from "./EventScene";
import { PhotoRow } from "./PhotoRow";

const width = "mx-auto max-w-page px-4 lg:px-8";
const link = "inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4";

/** What comes after the enquiry on Home: a way into every other page. */
export function HomeSections() {
  return (
    <>
      <section aria-labelledby="home-events" className="pt-20 lg:pt-32">
        <div className={`${width} flex flex-wrap items-end justify-between gap-x-8 gap-y-1`}>
          <h2 id="home-events" className="font-display text-section">
            {text.events.heading}
          </h2>
          <Link href="/events" className={link}>
            {text.events.link}
          </Link>
        </div>
        <ul className="mx-auto mt-6 grid max-w-page sm:grid-cols-2 lg:mt-8 lg:grid-cols-4 lg:px-8">
          {eventList.map(({ slug, event, name, card }) => (
            <li key={slug}>
              <EventCard event={event} name={name} text={card} href={`/events/${slug}`} heading="h3" layout="band" />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="home-spaces" className="py-20 lg:py-28">
        <div className={`${width} grid items-center gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]`}>
          <div>
            <h2 id="home-spaces" className="font-display text-section">
              {text.spaces.heading}
            </h2>
            <p className="mt-4 text-lg text-quiet">{text.spaces.line}</p>
            <Link href="/spaces" className={`${link} mt-3`}>
              {text.spaces.link}
            </Link>
          </div>
          {/* One day in two places, stepping down from the garden to the hall. The words beside it say the same. */}
          <div aria-hidden="true" className="grid grid-cols-12 grid-rows-[auto_auto]">
            <div className="col-span-8 col-start-1 row-start-1">
              <EventScene event="wedding" guests={120} view="garden" />
            </div>
            <div className="col-span-7 col-start-6 row-start-2 -mt-[24%]">
              <EventScene event="party" guests={120} view="hall" />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="home-guests" className="bg-card py-16 lg:py-24">
        <div className={width}>
          <h2 id="home-guests" className="font-display text-section">
            {text.guests.heading}
          </h2>
          <ul className="mt-6 grid gap-x-12 text-xl md:grid-cols-2 lg:mt-8 lg:text-2xl">
            {text.guests.list.map((item) => (
              <li key={item} className="border-t border-line/60 py-5 text-balance">
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap gap-x-12 gap-y-2 text-quiet">
            <p>{text.guests.note}</p>
            <p>{copy.visit.rating(business.google.rating, business.google.reviews, checkedOn())}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="home-gallery" className="py-20 lg:py-28">
        <div className={width}>
          <PhotoRow photos={["The garden after dark, lights on", "The hall set for a wedding", "A couple arriving"]} />
          <h2 id="home-gallery" className="mt-10 font-display text-section">
            {text.gallery.heading}
          </h2>
          <Link href="/gallery" className={`${link} mt-1`}>
            {text.gallery.link}
          </Link>
        </div>
      </section>

      <section aria-labelledby="home-visit" className={`${width} pb-20 lg:pb-28`}>
        <div className="grid items-end gap-x-12 gap-y-6 border-t-2 border-text pt-8 md:grid-cols-[1fr_auto] lg:pt-10">
          <div>
            <h2 id="home-visit" className="font-display text-section">
              {text.visit.heading}
            </h2>
            <p className="mt-3 text-lg text-quiet">{text.visit.line}</p>
          </div>
          <div className="flex flex-col items-start md:items-end">
            <a
              href={`tel:${business.phone}`}
              className="inline-flex min-h-11 items-center text-[clamp(1.75rem,7vw,2.75rem)] leading-tight font-semibold tabular-nums md:whitespace-nowrap underline decoration-accent decoration-2 underline-offset-8"
            >
              {business.phone_display}
            </a>
            <Link href="/visit" className={`${link} mt-3`}>
              {text.visit.link}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
