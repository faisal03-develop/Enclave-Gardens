"use client";

import { useState } from "react";
import { copy } from "@/content/copy";
import type { EventType } from "@/lib/types";
import { EventScene } from "./EventScene";
import { ViewSwitch, type View } from "./ViewSwitch";

/** One event drawn large, with buttons to see it in the garden or the hall. */
export function SceneSwitch({ event, guests }: { event: EventType; guests: number }) {
  const [view, setView] = useState<View>("garden");
  const [changed, setChanged] = useState(false);
  return (
    <figure>
      <EventScene event={event} guests={guests} view={view} fade={changed} />
      <ViewSwitch
        view={view}
        onView={(next) => {
          setView(next);
          setChanged(true);
        }}
        className="px-4 lg:px-0"
      />
      <figcaption className="px-5 text-[0.9375rem] text-quiet lg:px-1">{copy.scene.note}</figcaption>
    </figure>
  );
}
