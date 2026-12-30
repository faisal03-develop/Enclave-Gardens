"use client";

import { useId } from "react";
import { copy } from "@/content/copy";
import { addDays } from "@/lib/enquiry";
import type { Enquiry } from "@/lib/types";

const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const monthName = (month: string) =>
  new Date(`${month}-01T00:00:00Z`).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });

function moveMonth(month: string, by: number): string {
  const date = new Date(`${month}-01T00:00:00Z`);
  date.setUTCMonth(date.getUTCMonth() + by);
  return date.toISOString().slice(0, 7);
}

/** The days of a month in weeks from Monday, with gaps before the first and after the last. */
function weeksOf(month: string): (string | null)[][] {
  const first = `${month}-01`;
  const gap = (new Date(`${first}T00:00:00Z`).getUTCDay() + 6) % 7;
  const days: (string | null)[] = Array(gap).fill(null);
  for (let day = first; day.startsWith(month); day = addDays(day, 1)) days.push(day);
  while (days.length % 7) days.push(null);
  return Array.from({ length: days.length / 7 }, (_, n) => days.slice(n * 7, n * 7 + 7));
}

export function MonthCalendar({ month, today, enquiries, onMonth }: {
  month: string; // YYYY-MM
  today: string;
  enquiries: Enquiry[];
  onMonth: (month: string) => void;
}) {
  const id = useId();
  const statusOn = (day: string) => {
    const taken = enquiries.filter((e) => e.date === day).map((e) => e.status);
    return taken.includes("booked") ? "booked" : taken.includes("held") ? "held" : null;
  };
  const step = (by: number, label: string, path: string) => (
    <button
      type="button"
      aria-label={label}
      onClick={() => onMonth(moveMonth(month, by))}
      className="flex size-11 cursor-pointer items-center justify-center hover:text-accent"
    >
      <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5">
        <path d={path} fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    </button>
  );
  return (
    <section aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="font-display text-section">
        {copy.owner.calendar}
      </h2>
      <div className="mt-2 flex items-center justify-between">
        <p id={`${id}-month`} aria-live="polite" className="font-semibold">
          {monthName(month)}
        </p>
        <div className="-mr-3 flex">
          {step(-1, copy.owner.previousMonth, "m12.5 4-6 6 6 6")}
          {step(1, copy.owner.nextMonth, "m7.5 4 6 6-6 6")}
        </div>
      </div>
      {/* Only very large text needs more width than there is. Then the dates scroll, not the page. */}
      <div data-scrolls className="mt-1 overflow-x-auto">
        <table aria-labelledby={`${id}-month`} className="w-full min-w-72 table-fixed border-collapse">
          <thead>
            <tr>
              {weekdays.map((name) => (
                <th key={name} scope="col" abbr={name} className="pb-2 text-left text-[0.9375rem] font-normal text-quiet">
                  {name.slice(0, 3)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {weeksOf(month).map((week, n) => (
              <tr key={n}>
                {week.map((day, i) => {
                  const status = day && statusOn(day);
                  return (
                    <td
                      key={i}
                      data-date={day ?? undefined}
                      aria-current={day === today ? "date" : undefined}
                      className={`h-14 border border-line/40 px-0.5 py-0.5 align-top sm:px-1 tabular-nums aria-[current=date]:font-bold aria-[current=date]:underline aria-[current=date]:underline-offset-4 ${
                        status === "booked" ? "bg-accent text-on-accent" : status === "held" ? "bg-card outline-2 -outline-offset-2 outline-accent" : ""
                      }`}
                    >
                      {day && Number(day.slice(8))}
                      {status && (
                        <span className="block text-[0.6875rem] leading-4 font-semibold sm:text-[0.75rem]">{copy.owner.statuses[status]}</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
