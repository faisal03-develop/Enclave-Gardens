"use client";

import { useEffect, useRef, useState } from "react";
import { copy, sceneLabel } from "@/content/copy";
import { MAX_GUESTS, guestText, lightFor } from "@/lib/scene";
import type { EventType, Space } from "@/lib/types";
import { EventScene } from "./EventScene";

const events = Object.keys(copy.event.choices) as EventType[];
const spaces = Object.keys(copy.space.choices) as Space[];

const question = "font-semibold";
const choice =
  "relative flex min-h-11 cursor-pointer items-center justify-center border border-line bg-card px-3.5 text-center " +
  "has-checked:border-accent has-checked:bg-accent has-checked:text-on-accent " +
  "has-focus-visible:z-1 has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-text";

/** A small corner mark, so the chosen option is not shown by colour alone. */
function ChosenMark() {
  return (
    <svg viewBox="0 0 10 10" aria-hidden="true" className="absolute top-1 right-1 hidden size-2.5 peer-checked:block">
      <path d="M1.5 5.5 4 8l4.5-6" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function Planner({ intro, children }: { intro: React.ReactNode; children: React.ReactNode }) {
  const [event, setEvent] = useState<EventType>("wedding");
  const [guests, setGuests] = useState(120);
  const [space, setSpace] = useState<Space>("garden");
  const [bothView, setBothView] = useState<"garden" | "hall">("garden");
  const [changed, setChanged] = useState(false);
  const enquiry = useRef<HTMLElement>(null);
  const arrowKey = useRef(false);
  const choices = useRef<HTMLDivElement>(null);

  // On a slow phone the controls can be used before this script loads.
  // React does not hear those changes, so read them from the page once.
  useEffect(() => {
    const value = (selector: string) => choices.current?.querySelector<HTMLInputElement>(selector)?.value;
    setEvent((now) => (value("[name=event]:checked") as EventType) ?? now);
    setSpace((now) => (value("[name=space]:checked") as Space) ?? now);
    setGuests((now) => Number(value("#guests") ?? now));
  }, []);

  const light = lightFor(event);
  const view = space === "both" ? bothView : space;

  function chooseEvent(next: EventType) {
    setEvent(next);
    setChanged(true);
    // Arrow keys only pass over a choice, so they must not carry the visitor away.
    if (next === "other" && !arrowKey.current) enquiry.current?.focus();
  }

  function chooseSpace(next: Space) {
    setSpace(next);
    setBothView("garden");
    setChanged(true);
  }

  return (
    <div data-light={light}>
      <main>
        {intro}
        <div className="mx-auto max-w-page lg:mt-4 lg:grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12 lg:px-8">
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

            <fieldset
              className="mt-4 lg:mt-2"
              onKeyDown={(e) => {
                arrowKey.current = e.key.startsWith("Arrow");
              }}
              onPointerDown={() => {
                arrowKey.current = false;
              }}
            >
              <legend className={question}>{copy.event.question}</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {events.map((name) => (
                  <label key={name} className={`${choice} grow nth-[n+4]:min-w-[30%]`}>
                    <input
                      type="radio"
                      name="event"
                      value={name}
                      checked={event === name}
                      onChange={() => chooseEvent(name)}
                      className="peer sr-only"
                    />
                    {copy.event.choices[name]}
                    <ChosenMark />
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-7">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <label htmlFor="guests" className={question}>
                  {copy.guests.question}
                </label>
                {/* The slider already speaks this value, so it is hidden from screen readers here. */}
                <span aria-hidden="true" className="tabular-nums">
                  {guestText(guests)}
                </span>
              </div>
              <input
                id="guests"
                type="range"
                min={20}
                max={MAX_GUESTS}
                step={20}
                value={guests}
                aria-valuetext={guestText(guests)}
                aria-describedby="guests-note"
                onChange={(e) => {
                  setGuests(Number(e.target.value));
                  setChanged(true);
                }}
                className="slider"
                style={{ "--filled": `${((guests - 20) / (MAX_GUESTS - 20)) * 100}%` } as React.CSSProperties}
              />
              <p id="guests-note" className="text-[0.9375rem] text-quiet">
                {copy.guests.note}
              </p>
            </div>

            <fieldset className="mt-7">
              <legend className={question}>{copy.space.question}</legend>
              <div className="mt-2 grid grid-cols-3">
                {spaces.map((name) => (
                  <label key={name} className={`${choice} not-first:-ml-px`}>
                    <input
                      type="radio"
                      name="space"
                      value={name}
                      checked={space === name}
                      onChange={() => chooseSpace(name)}
                      className="peer sr-only"
                    />
                    {copy.space.choices[name]}
                    <ChosenMark />
                  </label>
                ))}
              </div>
            </fieldset>

            <a
              href="#enquiry"
              className="mt-7 flex min-h-13 items-center justify-center bg-accent px-6 text-lg font-semibold text-on-accent active:translate-y-px"
            >
              {copy.ask}
            </a>

            <section id="enquiry" ref={enquiry} tabIndex={-1} aria-labelledby="enquiry-heading" className="mt-16">
              <h2 id="enquiry-heading" className="font-display text-section">
                {copy.enquiry.heading}
              </h2>
            </section>
          </div>
        </div>
      </main>
      {children}
    </div>
  );
}
