"use client";

import { useSyncExternalStore } from "react";
import { todayInAccra } from "./enquiry";
import { loadEnquiries, watchEnquiries } from "./store";
import type { Enquiry } from "./types";

const never = () => () => {};

/** Today in Accra. Undefined until the page has loaded, because the server cannot know the visitor's day. */
export const useToday = (): string | undefined =>
  useSyncExternalStore(never, () => todayInAccra(), () => undefined);

/** The saved list, kept up to date. Undefined until the page has loaded. */
export const useEnquiries = (): Enquiry[] | undefined =>
  useSyncExternalStore(watchEnquiries, () => loadEnquiries(todayInAccra()), () => undefined);
