"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type Ref } from "react";
import { copy, summaryLine } from "@/content/copy";
import { LAST_DAY, addDays, todayInAccra, validateDraft, type FieldError } from "@/lib/enquiry";
import { useEnquiries, useToday } from "@/lib/hooks";
import { loadEnquiries, saveEnquiries } from "@/lib/store";
import type { Draft, EventType, Space } from "@/lib/types";

const text = copy.enquiry;
type FieldName = "otherEvent" | "date" | "name" | "phone";
const fieldOf: Record<FieldError, FieldName> = {
  event: "otherEvent",
  dateMissing: "date",
  dateRange: "date",
  name: "name",
  phone: "phone",
};

function Field({ name, label, error, ...input }: { name: FieldName; label: string; error?: string } & React.ComponentProps<"input">) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      <input
        id={id}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={`${id}-error`}
        className="mt-1.5 block min-h-12 w-full min-w-0 appearance-none border border-line bg-card px-3.5 text-text aria-invalid:border-2 aria-invalid:border-text"
        {...input}
      />
      <p id={`${id}-error`} aria-live="polite" className="flex items-start gap-2 font-semibold empty:hidden not-empty:mt-1.5">
        {error && (
          <svg viewBox="0 0 20 20" aria-hidden="true" className="mt-0.5 size-5 shrink-0">
            <path d="M10 1 20 19H0Z" fill="var(--accent)" />
            <path d="M10 7v6m0 2v2" stroke="var(--on-accent)" strokeWidth="2" />
          </svg>
        )}
        {error}
      </p>
    </div>
  );
}

export function EnquiryForm({ ref, event, guests, space, onAgain }: {
  ref: Ref<HTMLElement>;
  event: EventType;
  guests: number;
  space: Space;
  onAgain: () => void;
}) {
  const today = useToday();
  const enquiries = useEnquiries();
  const [otherEvent, setOtherEvent] = useState("");
  const [errors, setErrors] = useState<FieldError[]>([]);
  const [sentId, setSentId] = useState<string>();
  const form = useRef<HTMLFormElement>(null);
  const doneHeading = useRef<HTMLHeadingElement>(null);
  const sending = useRef(false);
  const id = useId();

  // If the owner screen was cleared, there is no enquiry left to point to.
  const isSent = enquiries?.some((enquiry) => enquiry.id === sentId) ?? false;

  useEffect(() => {
    if (isSent) doneHeading.current?.focus();
    else sending.current = false;
  }, [isSent]);

  function readDraft(): Draft {
    const data = new FormData(form.current!);
    const typed = (name: FieldName) => String(data.get(name) ?? "");
    return { eventType: event, otherEvent, guests, space, date: typed("date"), name: typed("name"), phone: typed("phone") };
  }

  function submit() {
    if (sending.current) return;
    const now = todayInAccra();
    const draft = readDraft();
    const found = validateDraft(draft, now);
    setErrors(found);
    if (found.length > 0) {
      form.current?.querySelector<HTMLInputElement>(`[name=${fieldOf[found[0]]}]`)?.focus();
      return;
    }
    sending.current = true;
    const enquiry = {
      ...draft,
      otherEvent: event === "other" ? draft.otherEvent.trim() : "",
      name: draft.name.trim(),
      phone: draft.phone.trim(),
      id: `enquiry-${Date.now()}`,
      status: "new" as const,
      sample: false,
    };
    saveEnquiries([enquiry, ...loadEnquiries(now)]);
    setSentId(enquiry.id);
  }

  /** Clears an error as soon as it is put right, without raising new ones while typing. */
  function recheck(changed: Partial<Draft> = {}) {
    if (errors.length === 0) return;
    const still = validateDraft({ ...readDraft(), ...changed }, todayInAccra());
    setErrors(errors.filter((error) => still.includes(error)));
  }

  const errorFor = (field: FieldName) => {
    const error = errors.find((e) => fieldOf[e] === field);
    return error && text.errors[error];
  };

  return (
    <section id="enquiry" ref={ref} tabIndex={-1} aria-labelledby={`${id}-heading`} className="mt-16 outline-none">
      <h2 id={`${id}-heading`} ref={doneHeading} tabIndex={-1} className="font-display text-section outline-none">
        {isSent ? text.doneHeading : text.heading}
      </h2>
      {isSent ? (
        <>
          <p className="mt-3">{text.doneLine}</p>
          <Link href="/owner" className="mt-6 flex min-h-13 items-center justify-center bg-accent px-6 text-lg font-semibold text-on-accent active:translate-y-px">
            {text.doneButton}
          </Link>
          <button
            type="button"
            onClick={() => {
              setSentId(undefined);
              setOtherEvent("");
              onAgain();
            }}
            className="mt-3 min-h-11 cursor-pointer font-semibold underline underline-offset-4"
          >
            {text.again}
          </button>
        </>
      ) : (
        <>
          <p className="mt-3 [overflow-wrap:anywhere]">{summaryLine({ eventType: event, otherEvent, guests, space })}</p>
          {/* method="dialog" keeps a tap before this script loads from sending the page anywhere. */}
          <form
            ref={form}
            method="dialog"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
            onInput={() => recheck()}
            className="mt-5 space-y-5"
          >
            {event === "other" && (
              <Field
                name="otherEvent"
                label={text.otherEvent}
                error={errorFor("otherEvent")}
                type="text"
                value={otherEvent}
                onChange={(e) => {
                  setOtherEvent(e.target.value);
                  recheck({ otherEvent: e.target.value });
                }}
              />
            )}
            {/* These keep their own values, so text typed before the script loads is not lost. */}
            <Field
              name="date"
              label={text.date}
              error={errorFor("date")}
              type="date"
              min={today && addDays(today, 1)}
              max={today && addDays(today, LAST_DAY)}
            />
            <Field name="name" label={text.name} error={errorFor("name")} type="text" autoComplete="name" />
            <Field name="phone" label={text.phone} error={errorFor("phone")} type="tel" inputMode="tel" autoComplete="tel" />
            <button type="submit" className="min-h-13 w-full cursor-pointer bg-accent px-6 text-lg font-semibold text-on-accent active:translate-y-px">
              {text.submit}
            </button>
          </form>
        </>
      )}
    </section>
  );
}
