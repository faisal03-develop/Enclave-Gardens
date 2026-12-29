"use client";

import { useId, useRef } from "react";

/** Radio buttons that look like blocks. `joined` sets them in one row that shares its borders. */
export function ChoiceGroup<T extends string>({ name, question, options, chosen, onChoose, joined = false, className = "" }: {
  name: string;
  question: string;
  options: { value: T; text: string }[];
  chosen: T;
  onChoose: (value: T, byArrowKey: boolean) => void;
  joined?: boolean;
  className?: string;
}) {
  // Next keeps earlier pages in the document, hidden, so each group needs a name of its own.
  const group = useId();
  const arrowKey = useRef(false);
  return (
    <fieldset
      data-choice={name}
      className={`min-w-0 ${className}`}
      onKeyDown={(e) => {
        arrowKey.current = e.key.startsWith("Arrow");
      }}
      onPointerDown={() => {
        arrowKey.current = false;
      }}
    >
      <legend className="font-semibold">{question}</legend>
      <div className={`mt-2 ${joined ? "grid grid-cols-3" : "flex flex-wrap gap-2"}`}>
        {options.map(({ value, text }) => (
          <label
            key={value}
            className={`relative flex min-h-11 cursor-pointer items-center justify-center border border-line bg-card px-3.5 text-center has-checked:border-accent has-checked:bg-accent has-checked:text-on-accent has-focus-visible:z-1 has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-text ${joined ? "not-first:-ml-px" : "grow nth-[n+4]:min-w-[30%]"}`}
          >
            <input
              type="radio"
              name={group}
              value={value}
              checked={chosen === value}
              onChange={() => onChoose(value, arrowKey.current)}
              className="peer sr-only"
            />
            {text}
            {/* A corner mark, so the chosen option is not shown by colour alone. */}
            <svg viewBox="0 0 10 10" aria-hidden="true" className="absolute top-1 right-1 hidden size-2.5 peer-checked:block">
              <path d="M1.5 5.5 4 8l4.5-6" fill="none" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
