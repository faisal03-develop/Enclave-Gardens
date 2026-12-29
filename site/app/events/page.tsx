import type { Metadata } from "next";
import { EventCard } from "@/components/EventCard";
import { PageIntro } from "@/components/PageIntro";
import { eventList, eventsPage, planHref } from "@/content/pages";

export const metadata: Metadata = { title: "Events" };

export default function EventsPage() {
  return (
    <main data-light="day" className="pb-16 lg:pb-24">
      <PageIntro headline={eventsPage.headline} line={eventsPage.line} />
      <ul className="mx-auto mt-8 grid max-w-page sm:grid-cols-2 lg:mt-12 lg:px-8">
        {eventList.map(({ slug, event, name, card }) => (
          <li key={slug}>
            <EventCard event={event} name={name} text={card} href={`/events/${slug}`} heading="h2" layout="stack" />
          </li>
        ))}
        <li className="sm:col-span-2 lg:mx-auto lg:mt-6 lg:w-3/4">
          <EventCard
            event="other"
            name={eventsPage.other.name}
            text={eventsPage.other.card}
            href={planHref("other")}
            heading="h2"
            layout="row"
          />
        </li>
      </ul>
    </main>
  );
}
