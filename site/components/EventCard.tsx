import Link from "next/link";
import { lightFor } from "@/lib/scene";
import type { EventType } from "@/lib/types";
import { EventScene } from "./EventScene";

// Beside means beside only while there is room. With very large text the words go below the drawing.
const layouts = {
  /** The drawing above the words. */
  stack: { card: "pt-3", words: "px-4 pb-8 sm:px-6" },
  /** The drawing beside the words. */
  row: {
    card: "items-center gap-x-3 py-3 @min-[17rem]:grid @min-[17rem]:grid-cols-[44%_minmax(0,1fr)] lg:gap-x-6",
    words: "px-4 @min-[17rem]:pl-0",
  },
  /** Beside on phones, above on wider screens. */
  band: {
    card: "items-center gap-x-3 max-sm:py-3 max-sm:@min-[17rem]:grid max-sm:@min-[17rem]:grid-cols-[44%_minmax(0,1fr)] sm:pt-4",
    words: "px-4 max-sm:@min-[17rem]:pl-0 sm:px-5 sm:pt-2 sm:pb-8",
  },
};

/** A link with its own drawing and its own light, so dusk and day can sit side by side. */
export function EventCard({ event, name, text, href, heading: Heading, layout }: {
  event: EventType;
  name: string;
  text: string;
  href: string;
  heading: "h2" | "h3";
  layout: keyof typeof layouts;
}) {
  return (
    <Link
      href={href}
      data-light={lightFor(event)}
      className="group @container block h-full focus-visible:-outline-offset-6"
    >
      <div className={layouts[layout].card}>
        {/* The name and text say it all, so the drawing is left out for screen readers. */}
        <div aria-hidden="true">
          <EventScene event={event} guests={200} view="garden" />
        </div>
        <div className={layouts[layout].words}>
          <Heading className="font-display text-[1.375rem] leading-tight underline decoration-accent decoration-2 underline-offset-6 group-hover:text-accent lg:text-2xl">
            {name}
          </Heading>
          <p className="mt-2 text-quiet">{text}</p>
        </div>
      </div>
    </Link>
  );
}
