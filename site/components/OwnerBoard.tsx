"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { copy, summaryLine } from "@/content/copy";
import { findClash, setStatus } from "@/lib/bookings";
import { todayInAccra } from "@/lib/enquiry";
import { useEnquiries, useToday } from "@/lib/hooks";
import { resetEnquiries, saveEnquiries } from "@/lib/store";
import type { Enquiry, Status } from "@/lib/types";
import { MonthCalendar } from "./MonthCalendar";
import { StatusMark } from "./StatusMark";

const text = copy.owner;

const longDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });

type Action = { label: string; to: Status };
const hold: Action = { label: text.actions.hold, to: "held" };
const confirm: Action = { label: text.actions.confirm, to: "booked" };
const decline: Action = { label: text.actions.decline, to: "declined" };
const undo: Action = { label: text.actions.undo, to: "new" };
const actionsFor: Record<Status, Action[]> = {
  new: [hold, confirm, decline],
  held: [confirm, decline, undo],
  booked: [undo],
  declined: [undo],
};

function Entry({ enquiry, clash, onStatus }: {
  enquiry: Enquiry;
  clash: Enquiry | null;
  onStatus: (to: Status) => void;
}) {
  const id = useId();
  const { status } = enquiry;
  const shared = clash && (enquiry.space === "both" ? clash.space : enquiry.space);
  return (
    <li className={enquiry.sample ? "border-t border-line/50 py-6" : "mb-6 border-2 border-accent bg-card p-4 sm:p-5"}>
      <div className="flex items-start justify-between gap-4">
        <h2 id={id} className="min-w-0 text-lg font-semibold [overflow-wrap:anywhere]">
          {enquiry.name}
        </h2>
        <p className="flex shrink-0 items-center gap-2 font-semibold">
          <StatusMark status={status} />
          {text.statuses[status]}
        </p>
      </div>
      <p className="text-[0.9375rem] text-quiet">{enquiry.sample ? text.sample : text.own}</p>
      <p className="mt-3 font-semibold">{longDate(enquiry.date)}</p>
      <p className="[overflow-wrap:anywhere]">
        {summaryLine(enquiry)}
      </p>
      {enquiry.phone && <p className="tabular-nums">{enquiry.phone}</p>}
      {clash && shared && status !== "declined" && (
        <p className="mt-3 flex items-start gap-2 font-semibold">
          <svg viewBox="0 0 20 20" aria-hidden="true" className="mt-0.5 size-5 shrink-0">
            <path d="M10 1 20 19H0Z" fill="var(--accent)" />
            <path d="M10 7v6m0 2v2" stroke="var(--on-accent)" strokeWidth="2" />
          </svg>
          {text.clash(shared, clash.status)}
        </p>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        {actionsFor[status].map(({ label, to }) => (
          <button
            key={label}
            type="button"
            aria-describedby={id}
            data-to={to}
            onClick={() => onStatus(to)}
            className="min-h-11 cursor-pointer border border-line bg-card px-3 hover:border-text active:translate-y-px"
          >
            {label}
          </button>
        ))}
      </div>
    </li>
  );
}

export function OwnerBoard() {
  const today = useToday();
  const enquiries = useEnquiries();
  const [chosenMonth, setChosenMonth] = useState<string>();
  const [news, setNews] = useState("");
  const list = useRef<HTMLUListElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  const own = enquiries?.find((enquiry) => !enquiry.sample);

  function change(enquiry: Enquiry, index: number, to: Status) {
    // The pressed button is about to go, so wait for the new ones and move the focus there.
    flushSync(() => {
      saveEnquiries(setStatus(enquiries!, enquiry.id, to));
      setChosenMonth(enquiry.date.slice(0, 7)); // so the calendar shows what changed
      setNews(`${enquiry.name}: ${text.statuses[to]}`);
    });
    list.current?.children[index]?.querySelector<HTMLElement>(`[data-to=${to === "new" ? "held" : "new"}]`)?.focus({ preventScroll: true });
  }

  function reset() {
    resetEnquiries(todayInAccra());
    setChosenMonth(undefined);
    setNews("");
    heading.current?.focus();
  }

  return (
    <main data-light="day" className="min-h-dvh">
      <div className="mx-auto max-w-page px-4 pt-4 pb-16 lg:px-8 lg:pb-24">
        <Link href="/" className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4">
          {text.back}
        </Link>
        <h1 ref={heading} tabIndex={-1} className="mt-2 font-display text-[clamp(min(2.25rem,16vw),6vw,3.5rem)] leading-[1.05] outline-none">
          {text.heading}
        </h1>
        <p className="mt-2 text-quiet">{text.line}</p>
        <p role="status" className="sr-only">
          {news}
        </p>
        {enquiries && today && (
          <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16">
            <div>
              {!own && <p className="mb-6 border-2 border-dashed border-line p-4 sm:p-5">{text.none}</p>}
              <ul ref={list}>
                {enquiries.map((enquiry, index) => (
                  <Entry
                    key={enquiry.id}
                    enquiry={enquiry}
                    clash={findClash(enquiries, enquiry)}
                    onStatus={(to) => change(enquiry, index, to)}
                  />
                ))}
              </ul>
              <button type="button" onClick={reset} className="mt-2 min-h-11 cursor-pointer font-semibold underline underline-offset-4">
                {text.reset}
              </button>
            </div>
            <div className="lg:sticky lg:top-12 lg:self-start">
              <MonthCalendar
                month={chosenMonth ?? (own?.date ?? today).slice(0, 7)}
                today={today}
                enquiries={enquiries}
                onMonth={setChosenMonth}
              />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
