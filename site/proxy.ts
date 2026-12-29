import { NextResponse, type NextRequest } from "next/server";
import { eventList } from "@/content/pages";

// Next starts sending an event page before the page can say "not found", which would answer 200.
// Checking the name here first gives an unknown event a real 404.
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (eventList.some((page) => page.slug === slug)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/not-found", request.url));
}

export const config = { matcher: "/events/:slug" };
