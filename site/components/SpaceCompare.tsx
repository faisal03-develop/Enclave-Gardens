"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { copy, sceneLabel } from "@/content/copy";
import { eventList, planHref, site, spacesPage } from "@/content/pages";
import { lightFor } from "@/lib/scene";
import type { EventType } from "@/lib/types";
import { ChoiceGroup } from "./ChoiceGroup";
import { EventScene } from "./EventScene";

const views = ["garden", "hall"] as const;

/** The whole Spaces page, because its light follows the chosen event. */
export function SpaceCompare({ intro }: { intro: React.ReactNode }) {
  const [event, setEvent] = useState<EventType>("wedding");
  const [changed, setChanged] = useState(false);
  const choices = useRef<HTMLDivElement>(null);
  const light = lightFor(event);

  // As in the planner: keep a choice made before this script loaded.
  useEffect(() => {
    const shown = choices.current?.querySelector<HTMLInputElement>(":checked")?.value as EventType | undefined;
    setEvent((now) => shown ?? now);
  }, []);

  return (
    <main data-light={light}>
      {intro}
      <div ref={choices} className="mx-auto max-w-page px-4 pt-6 lg:px-8">
        <ChoiceGroup
          name="event"
          question={copy.event.question}
          options={eventList.map((page) => ({ value: page.event, text: copy.event.choices[page.event] }))}
          chosen={event}
          onChoose={(next) => {
            setEvent(next);
            setChanged(true);
          }}
          layout="four"
          className="max-w-3xl"
        />
        <p role="status" className="sr-only">
          {changed ? views.map((view) => sceneLabel(event, view, light)).join(". ") : ""}
        </p>
      </div>

      <div className="mx-auto grid max-w-page gap-y-12 pt-6 md:grid-cols-2 lg:gap-x-12 lg:px-8">
        {views.map((view) => (
          <section key={view} aria-labelledby={`${view}-heading`}>
            <figure>
              <EventScene event={event} guests={200} view={view} fade={changed} />
            </figure>
            <h2 id={`${view}-heading`} className="mt-2 px-4 font-display text-section lg:px-0">
              {spacesPage[view].heading}
            </h2>
            <p className="mt-3 max-w-prose px-4 lg:px-0">{spacesPage[view].text}</p>
          </section>
        ))}
      </div>
      <p className="mx-auto max-w-page px-4 pt-8 text-[0.9375rem] text-quiet lg:px-8">{spacesPage.note}</p>

      <section aria-labelledby="both-heading" className="mx-auto max-w-page px-4 py-16 lg:px-8 lg:py-24">
        <div className="grid gap-x-12 gap-y-6 bg-card p-5 sm:p-8 md:grid-cols-[2fr_3fr] lg:p-12">
          <h2 id="both-heading" className="font-display text-section">
            {spacesPage.both.heading}
          </h2>
          <div>
            <p className="text-lg lg:text-xl">{spacesPage.both.text}</p>
            <Link
              href={planHref(event)}
              className="mt-6 flex min-h-13 items-center justify-center bg-accent px-8 text-lg font-semibold text-on-accent active:translate-y-px sm:inline-flex"
            >
              {site.plan}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
