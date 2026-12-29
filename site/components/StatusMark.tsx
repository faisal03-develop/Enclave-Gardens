import type { Status } from "@/lib/types";

/** A shape for each status, so it never depends on colour: empty, half, full, crossed out. */
export function StatusMark({ status, className = "size-3.5" }: { status: Status; className?: string }) {
  return (
    <svg viewBox="0 0 14 14" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d="M1 1h12v12H1z" fill={status === "booked" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" />
      {status === "held" && <path d="M1 13V1l12 12z" fill="currentColor" />}
      {status === "declined" && <path d="m3.5 3.5 7 7m0-7-7 7" stroke="currentColor" strokeWidth="1.8" />}
    </svg>
  );
}
