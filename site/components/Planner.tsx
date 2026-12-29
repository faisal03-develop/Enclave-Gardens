"use client";

import { useEffect, useId, useRef, useState } from "react";
import { copy, sceneLabel } from "@/content/copy";
import { MAX_GUESTS, guestText, lightFor } from "@/lib/scene";
import type { EventType, Space } from "@/lib/types";
import { ChoiceGroup } from "./ChoiceGroup";
import { EnquiryForm } from "./EnquiryForm";
import { EventScene } from "./EventScene";

const events = Object.keys(copy.event.choices) as EventType[];
const FIRST_EVENT: EventType = "wedding";
const spaces = Object.keys(copy.space.choices) as Space[];

export function Planner({ intro, children }: { intro: React.ReactNode; children: React.ReactNode }) {
  const [event, setEvent] = useState<EventType>(FIRST_EVENT);
  const [guests, setGuests] = useState(120);
  const [space, setSpace] = useState<Space>("garden");
  const [bothView, setBothView] = useState<"garden" | "hall">("garden");
  const [changed, setChanged] = useState(false);
  const enquiry = useRef<HTMLElement>(null);
  const id = useId();
  const planner = useRef<HTMLDivElement>(null);
  const choices = useRef<HTMLDivElement>(null);

  const hasRun = useRef(false);

  // On a slow phone the controls can be used before this script loads.
  // React does not hear those changes, so read them from the page once.
  // A link such as /?event=market also asks for an event here.
  useEffect(() => {
    const value = (selector: string) => choices.current?.querySelector<HTMLInputElement>(selector)?.value;
    const shown = value("[data-choice=event] :checked") as EventType | undefined;
    const asked = events.find((name) => name === new URLSearchParams(window.location.search).get("event"));
    const pickedEarly = !hasRun.current && shown !== FIRST_EVENT;
    hasRun.current = true;
    setEvent((now) => (pickedEarly ? shown : (asked ?? shown)) ?? now);
    setSpace((now) => (value("[data-choice=space] :checked") as Space) ?? now);
    setGuests((now) => Number(value("[type=range]") ?? now));
  }, []);

  const light = lightFor(event);
  const view = space === "both" ? bothView : space;

  function chooseEvent(next: EventType, byArrowKey: boolean) {
    setEvent(next);
    setChanged(true);
    // The visitor has moved on from the event the link asked for.
    if (window.location.search) window.history.replaceState(null, "", window.location.pathname);
    // Arrow keys only pass over a choice, so they must not carry the visitor away.
    if (next === "other" && !byArrowKey) enquiry.current?.focus();
  }

  function planAnother() {
    choices.current?.querySelector<HTMLInputElement>("[data-choice=event] :checked")?.focus({ preventScroll: true });
    planner.current?.scrollIntoView();
  }

  function chooseSpace(next: Space) {
    setSpace(next);
    setBothView("garden");
    setChanged(true);
  }

  return (
    <main data-light={light}>
        {intro}
        <div id="planner" ref={planner} className="mx-auto max-w-page lg:mt-4 lg:grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12 lg:px-8">
          <figure className="lg:sticky lg:top-12 lg:self-start">
            <div className="relative">
              <EventScene event={event} guests={guests} view={view} fade={changed} />
              {space === "both" && (
                <div className="absolute inset-x-4 bottom-3 flex justify-between lg:inset-x-0">
                  {(["garden", "hall"] as const).map((name) => (
                    <button
                      key={name}
                      type="button"
                      aria-pressed={view === name}
                      onClick={() => {
                        setBothView(name);
                        setChanged(true);
                      }}
                      className="min-h-11 cursor-pointer px-1 font-semibold underline decoration-2 underline-offset-6 aria-pressed:text-accent aria-pressed:decoration-4"
                    >
                      {name === "garden" ? copy.scene.seeGarden : copy.scene.seeHall}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <figcaption className="-mt-3 px-4 text-[0.9375rem] text-quiet lg:px-0">{copy.scene.note}</figcaption>
          </figure>

          <div ref={choices} className="px-4 lg:px-0">
            <p role="status" className="sr-only">
              {changed ? sceneLabel(event, view, light) : ""}
            </p>

            <ChoiceGroup
              name="event"
              question={copy.event.question}
              options={events.map((value) => ({ value, text: copy.event.choices[value] }))}
              chosen={event}
              onChoose={chooseEvent}
              className="mt-4 lg:mt-2"
            />

            <div className="mt-7">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <label htmlFor={`${id}-guests`} className="font-semibold">
                  {copy.guests.question}
                </label>
                {/* The slider already speaks this value, so it is hidden from screen readers here. */}
                <span aria-hidden="true" className="tabular-nums">
                  {guestText(guests)}
                </span>
              </div>
              <input
                id={`${id}-guests`}
                type="range"
                min={20}
                max={MAX_GUESTS}
                step={20}
                value={guests}
                aria-valuetext={guestText(guests)}
                aria-describedby={`${id}-note`}
                onChange={(e) => {
                  setGuests(Number(e.target.value));
                  setChanged(true);
                }}
                className="slider"
                style={{ "--filled": `${((guests - 20) / (MAX_GUESTS - 20)) * 100}%` } as React.CSSProperties}
              />
              <p id={`${id}-note`} className="text-[0.9375rem] text-quiet">
                {copy.guests.note}
              </p>
            </div>

            <ChoiceGroup
              name="space"
              question={copy.space.question}
              options={spaces.map((value) => ({ value, text: copy.space.choices[value] }))}
              chosen={space}
              onChoose={chooseSpace}
              joined
              className="mt-7"
            />

            <a
              href="#enquiry"
              onClick={(e) => {
                e.preventDefault();
                enquiry.current?.scrollIntoView();
                enquiry.current?.focus({ preventScroll: true });
              }}
              className="mt-7 flex min-h-13 items-center justify-center bg-accent px-6 text-lg font-semibold text-on-accent active:translate-y-px"
            >
              {copy.ask}
            </a>

            <EnquiryForm ref={enquiry} event={event} guests={guests} space={space} onAgain={planAnother} />
          </div>
        </div>
        {children}
    </main>
  );
}
