import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EventCard } from "@/components/EventCard";
import { SceneSwitch } from "@/components/SceneSwitch";
import { eventList, eventPages, eventsPage, planHref, type EventPage } from "@/content/pages";
import { lightFor } from "@/lib/scene";

export const generateStaticParams = () => eventList.map(({ slug }) => ({ slug }));

const find = (slug: string): EventPage | undefined => eventList.find((page) => page.slug === slug);

export async function generateMetadata({ params }: PageProps<"/events/[slug]">): Promise<Metadata> {
  return { title: find((await params).slug)?.name };
}

export default async function EventTypePage({ params }: PageProps<"/events/[slug]">) {
  const page = find((await params).slug);
  if (!page) notFound(); // proxy.ts catches this first
  // Neighbouring pages swap sides, so they do not feel like one page with new words.
  const drawingRight = page.slug === "parties" || page.slug === "corporate";

  return (
    <main data-light={lightFor(page.event)}>
      <div className="mx-auto max-w-page lg:px-8">
        <nav aria-label="Breadcrumb" className="px-4 pt-2 lg:px-0 lg:pt-6">
          <ol className="flex flex-wrap items-center gap-x-2 text-[0.9375rem]">
            {[{ href: "/", text: eventsPage.home }, { href: "/events", text: "Events" }].map(({ href, text }) => (
              <li key={href} className="flex items-center gap-x-2">
                <Link href={href} className="inline-flex min-h-11 min-w-11 items-center underline underline-offset-4">
                  {text}
                </Link>
                <span aria-hidden="true" className="text-quiet">/</span>
              </li>
            ))}
            <li aria-current="page" className="text-quiet">
              {page.name}
            </li>
          </ol>
        </nav>

        <div
          className={`grid items-center gap-x-12 gap-y-4 pt-2 ${drawingRight ? "lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]" : "lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"}`}
        >
          <div className={`px-4 lg:px-0 ${drawingRight ? "" : "lg:order-last"}`}>
            <h1 className="font-display text-[clamp(min(2.25rem,16vw),8vw,3.75rem)] leading-[1.05]">{page.headline}</h1>
            <p className="mt-4 text-lg text-quiet">{page.line}</p>
          </div>
          <SceneSwitch event={page.event} guests={200} />
        </div>

        <div
          className={`grid gap-x-16 gap-y-12 px-4 pt-14 pb-16 lg:px-0 lg:pt-20 lg:pb-24 ${drawingRight ? "lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]" : "lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"}`}
        >
          <section aria-labelledby="set-up" className={drawingRight ? "lg:order-last" : ""}>
            <h2 id="set-up" className="font-display text-section">
              {eventsPage.setUp}
            </h2>
            <ul className="mt-5 text-lg lg:text-xl">
              {page.setUp.map((text) => (
                <li key={text} className="border-t border-line/50 py-4">
                  {text}
                </li>
              ))}
            </ul>
            {page.extra && <p className="border-t border-line/50 pt-4 text-quiet">{page.extra}</p>}
            <Link
              href="/spaces"
              className="mt-2 inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4"
            >
              {eventsPage.spaces}
            </Link>
          </section>
          <section aria-labelledby="settle" className="self-start bg-card p-5 sm:p-8">
            <h2 id="settle" className="font-display text-2xl leading-tight">
              {eventsPage.settle}
            </h2>
            <ul className="mt-4 space-y-4">
              {page.settle.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
            <Link
              href={planHref(page.event)}
              className="mt-7 flex min-h-13 items-center justify-center bg-accent px-6 text-center text-lg font-semibold text-on-accent active:translate-y-px"
            >
              {page.button}
            </Link>
          </section>
        </div>
      </div>

      <nav aria-label="Other events">
        <ul className="grid sm:grid-cols-2">
          {page.others.map((slug) => {
            const { event, name, card } = eventPages[slug];
            return (
              <li key={slug} data-light={lightFor(event)}>
                <div className="mx-auto h-full max-w-xl">
                  <EventCard event={event} name={name} text={card} href={`/events/${slug}`} heading="h2" layout="row" />
                </div>
              </li>
            );
          })}
        </ul>
      </nav>
    </main>
  );
}
