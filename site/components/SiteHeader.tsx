"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { site } from "@/content/pages";
import { business } from "@/lib/business";

/** Always in the dusk colours, so it stays steady while the page changes light. */
export function SiteHeader() {
  const path = usePathname();
  const [openOn, setOpenOn] = useState<string>(); // the page the menu was opened on, so moving on closes it
  const menu = useRef<HTMLButtonElement>(null);
  if (path === "/owner") return null;
  const isOpen = openOn === path;

  return (
    <header
      data-light="dusk"
      className="relative z-5"
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !isOpen) return;
        setOpenOn(undefined);
        menu.current?.focus();
      }}
    >
      <div className="mx-auto flex max-w-page flex-wrap items-center gap-x-1 px-4 min-[380px]:gap-x-2 py-2 md:gap-x-7 lg:px-8 lg:py-3">
        <Link href="/" className="mr-auto flex min-h-11 items-center font-display text-[0.9375rem] leading-tight sm:text-lg lg:text-xl">
          <span className="max-w-[8.5rem] sm:max-w-none md:max-lg:max-w-[12rem]">{business.name}</span>
        </Link>
        <button
          ref={menu}
          type="button"
          aria-expanded={isOpen}
          aria-controls="site-menu"
          onClick={() => setOpenOn(isOpen ? undefined : path)}
          className="min-h-11 cursor-pointer px-1.5 text-[0.9375rem] font-semibold underline decoration-2 underline-offset-6 sm:text-base md:hidden"
        >
          {site.menu}
        </button>
        <nav
          id="site-menu"
          aria-label="Main"
          className={`${isOpen ? "" : "max-md:hidden"} max-md:order-last max-md:w-full max-md:pt-1 max-md:pb-2`}
        >
          <ul className="md:flex md:gap-7">
            {site.links.map(({ href, text }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={path === href ? "page" : path.startsWith(`${href}/`) ? "true" : undefined}
                  onClick={() => setOpenOn(undefined)}
                  className="flex min-h-12 items-center underline-offset-8 hover:text-accent aria-[current]:font-semibold aria-[current]:underline aria-[current]:decoration-accent aria-[current]:decoration-2 max-md:border-t max-md:border-line/40 md:min-h-11 md:min-w-11 md:justify-center"
                >
                  {text}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link
          href="/#planner"
          onClick={(e) => {
            setOpenOn(undefined);
            // Already on Home: stay on this copy of the page, so the visitor's choices are kept.
            const planner = path === "/" && [...document.querySelectorAll("#planner")].find((el) => el.getClientRects().length > 0);
            if (!planner) return;
            e.preventDefault();
            planner.scrollIntoView();
          }}
          className="flex min-h-11 items-center bg-accent px-3 text-[0.9375rem] font-semibold whitespace-nowrap text-on-accent active:translate-y-px sm:px-4 sm:text-base"
        >
          {site.plan}
        </Link>
      </div>
    </header>
  );
}
