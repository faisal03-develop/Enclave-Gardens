# Enclave Gardens Event Center Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. If that skill is not installed, follow section 9 in order. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A phone-first concept website of nine public pages where a visitor explores the venue, sets up an event in a drawn space, sends a sample enquiry, and finds it waiting on a sample owner screen.

**Architecture:** Nine static public pages and a sample `/owner` page, in one Next.js app with no backend. Small tested functions in `lib/` decide the scene, the form rules and the booking rules. The enquiry lives in `sessionStorage`, so it stays in one browser tab.

**Tech Stack:** Next.js 16, React, TypeScript, Tailwind CSS 4, SVG, Vitest, Playwright.

**Spec:** sections 1 to 7 of this file. They hold the design Faisal approved on 29 December 2026, plus the extra pages he asked for the same day. The original, with the options he turned down, is `leads/enclave-gardens-event-center-design.md` in his Google Maps LEADS project.

Accra, Ghana. Research checked on 29 December 2026. The pitch is on Tuesday 12 January 2027.

## 0. Instructions for Claude

You are building this for Faisal, a full-stack developer, who will show it to the venue's owner as a proof of concept.

- **Work through section 9 in order.** There were two planned stops. The first, after Task 3, is done: Faisal approved the drawing. The second is after Task 9: show him every page and wait for his yes.
- **Otherwise stop only** before deploying, pushing to a remote, spending money, or if a fact you truly need is missing.
- **If something is unclear**, choose the simplest option that fits section 3 and record it in `NOTES.md`.
- **Before writing code**, read `site/AGENTS.md` if it exists, and the relevant pages in `site/node_modules/next/dist/docs/`. The installed Next.js may be newer than what you know.
- **Track progress** by ticking boxes. A new session continues from the first unticked box.
- **Look at what you build.** Take screenshots at 390 px and 1440 px after each visual task, study them, and fix what looks wrong.

## 1. The business

| Item | Detail | May appear on the site |
| --- | --- | --- |
| Name | Enclave Gardens Event Center | Yes |
| Phone | +233 23 410 1088 | Yes |
| Address | 3a Justice E.P. Sowah Ave, Accra, Ghana | Yes |
| Hours | Monday to Saturday 9:00 to 19:00, Sunday 12:00 to 15:00. Time zone Africa/Accra | Yes |
| Google rating | 4.5 from 478 reviews, checked 29 December 2026 | Yes, with the date |
| Event types | Weddings, parties, corporate events and a market, from reviews and directories | As choices and planning pages. Never say what the venue provides |
| Indoor and outdoor space | Mentioned by a reviewer and a directory | As Garden and Hall, with no sizes or features |
| What guests mention | Neat and well kept, clean washrooms, a helpful team, a quiet part of East Legon near the airport and shops. From five Google reviews | Yes, in the exact words of section 5, with the source note |
| Accra Goods Market | An events site listed it at Enclave Gardens on 1 and 2 December 2023 | Yes, once, on the Markets page |
| Prices | Quoted on a TikTok page, not confirmed | **No** |
| Reviewer complaints | Cooling, parking, washrooms | **No** |

**Their website today:** search results show enclavegarden.com with the same phone and street. On 29 December 2026 a browser blocked it, because its security certificate is for a different address. Its pages were not seen, and who controls it is not confirmed.

## 2. What this demo has to do

The owner opens the link on a phone, changes the event a few times, sends an enquiry as if they were a customer, then sees it on the owner screen. They should think: *this is my venue, and this would save me phone calls.*

**It fails if** it could be taken for the official site, says something untrue, loads slowly on a phone, or feels like a plain form.

## 3. Global Constraints

1. **Concept label on every page**, fixed at the top: "Concept by Faisal. Not the official site."
2. **Use only the facts marked Yes in section 1.** Never invent prices, capacity, services, staff, awards or testimonials.
3. **Nothing leaves the browser.** No API calls, email, WhatsApp or analytics. Plain `tel:` and map links are fine.
4. **Never contact the business.** Faisal does the outreach.
5. **No photos from Google, Facebook or Instagram, and no copy of their logo.** Set the name in the display font.
6. **Sample data must look like sample data.** Every invented enquiry says "Sample". Use names like "Sample customer 1", never a realistic person or phone number.
7. **Keep it private.** `BUILD.md`, `NOTES.md` and `docs/` stay outside `site/`.
8. **Do not deploy or push without Faisal's yes.** Local commits are fine.
9. **noindex** through both the metadata and the `X-Robots-Tag` header. Do not block the site in `robots.txt`, because then search engines never see the noindex. No structured data.
10. **Accessibility:** WCAG 2.2 AA, touch targets of at least 44 px, full keyboard use, visible focus, no meaning by colour alone.
11. **Speed:** Lighthouse mobile 95 or more for performance and accessibility.
12. **No extra libraries:** no UI kit, 3D library, animation library, state library, database or CMS.

## Review Focus

These are easy to miss. Each has a test in the task named.

1. Browser storage is blocked or full: the enquiry still reaches the owner screen within the visit (Task 4).
2. The visitor's phone is in another time zone: "today" still means today in Accra (Task 4).
3. The send button is tapped twice: only one enquiry is saved (Task 5).
4. The visitor changes the event after filling in the form: nothing they typed is lost (Task 5).
5. A very long name or event description: the owner screen wraps it with no sideways scroll (Task 6).

## 4. Design

**Idea: the light follows the event.** One drawn place. A wedding turns it to dusk with the string lights on, and a market turns it to day. The whole page changes with it, not only the picture.

### Colours

Contrast was calculated. Text pairs are 5.4:1 or higher, and field borders are 4.2:1 or higher.

| Token | Dusk: wedding, party | Day: corporate, market, other |
| --- | --- | --- |
| `bg` | `#12261C` | `#F7FAF2` |
| `card` | `#1B3527` | `#FFFFFF` |
| `text` | `#FFF4DC` | `#17271D` |
| `quiet` | `#D5CDB4` | `#4A5B4F` |
| `accent` | `#F2B84B` | `#B3402A` |
| `on-accent` | `#12261C` | `#FFFFFF` |
| `line` | `#8FA695` | `#6B7B70` |

Set them as CSS variables under `[data-light="dusk"]` and `[data-light="day"]` on the page wrapper. The owner screen always uses Day.

### Type

- **Young Serif**: venue name and headings only.
- **Figtree**: everything else, at 17 px.

Opening headline: `clamp(2.25rem, 8vw, 4.5rem)`, line height 1.05.

### Layout and motion

- **Phone:** label, name, headline, drawing, then choices directly under it, so a tap and its result fit on one screen at 390 x 844.
- **Desktop, from 1024 px:** the drawing takes about 60% on the left and stays in view while the choices sit on the right.
- Page width 1200 px. Square, calm shapes and few borders.
- Changing the event fades the colours and items over 400 ms. With reduced motion it is instant.

Avoid the look of a generated template: no gradient blobs, glass cards, three identical icon cards, small uppercase label above every heading, emoji icons, counters or fade-in on every section.

### The drawing

An angled view from a raised corner, in flat shapes with one shadow tone. It is inline SVG with `viewBox="0 0 800 560"`. The floor is a grid of 12 by 12 tiles.

- **Garden:** grass, low hedge on the two far sides, five simple trees, and string lights on poles. Lit at dusk, unlit by day.
- **Hall:** floor, two far walls, tall windows and hanging lamps. The windows show dusk or day.
- Never draw a sign, a logo or any detail claimed to be from the real building.

## 5. Pages and final copy

British English, short and warm. Text for the planner, enquiry and owner screen lives in `site/content/copy.ts`. Text for the extra pages lives in `site/content/pages.ts`.

### Home, `/`

| Place | Text |
| --- | --- |
| Label | Concept by Faisal. Not the official site. |
| Name | Enclave Gardens Event Center |
| Headline | See your day take shape. |
| Line | Choose your event and watch the space get ready for it. |
| Event question | What are you planning? |
| Event choices | Wedding · Party · Corporate event · Market · Something else |
| Guest question | How many guests? |
| Guest value | About {n} guests, and for the last step: 300+ guests |
| Guest note | The venue will confirm what fits. |
| Space question | Where? |
| Space choices | Garden · Hall · Both |
| Scene switch, for Both | See the garden · See the hall |
| Under the drawing | Illustration only, not the real floor plan. |
| Button | Ask about a date |
| Enquiry heading | Ask about a date |
| Summary line | {Event}, {guests}, {space}. With "Something else", leave out the event until it is typed |
| Extra field for Something else | What are you planning? |
| Fields | Date · Your name · Phone number |
| Submit | Send sample enquiry |
| Done heading | Your sample enquiry is ready |
| Done line | This is a demo. Nothing was sent to the venue. |
| Done button | See it on the owner's screen |
| Again | Plan another event |
| Details heading, on `/visit` | Visit or call |
| Rating | 4.5 on Google from 478 reviews, checked 29 December 2026 |
| Map link | Get directions |
| Hours note | Holiday hours may differ. Please call first. |
| Footer | Design concept made by Faisal to show the venue. · Owner screen (sample) |

| Error | Text |
| --- | --- |
| Event missing | Tell us what you are planning. |
| Date missing | Choose a date. |
| Date not allowed | Choose a date from tomorrow, up to two years ahead. |
| Name missing | Enter your name. |
| Phone not valid | Enter a phone number with 8 to 15 digits. |

### Site map

Added on 29 December 2026, after Faisal approved the drawing and asked for a fuller site.

```text
/                      Home: the planner, then a way into every other page
/events                All four event types
  /events/weddings
  /events/parties
  /events/corporate
  /events/markets
/spaces                Garden, hall, and using both
/gallery               Marked places for the venue's own photos
/visit                 Phone, map, hours and common questions
/owner                 Sample owner screen, linked from the footer and the end of the enquiry only
```

**Header on every page except `/owner`:** Enclave Gardens Event Center (links home) · Events · Spaces · Gallery · Visit · button "Plan your event", which goes to `/#planner`. On phones the four links sit behind a "Menu" button, and the main button stays visible. Mark the current page with `aria-current="page"` and an underline.

**Footer on every page:** the four header links, the phone number, the credit line, and "Owner screen (sample)".

**Breadcrumb on the four event pages only:** Home / Events / Weddings.

**Links:** each event page links to its two nearest events, to Spaces, and to the planner with that event already chosen (`/?event=wedding#planner`). No page is a dead end.

The words below describe how to plan an event. They never say what the venue provides, because that is not confirmed.

### Home, more sections

They come after the enquiry, in this order. The full visit details move to `/visit`.

| Place | Text |
| --- | --- |
| Events heading | Four ways to use the space |
| Events cards | Weddings: An aisle, round tables and lights at dusk. · Parties: Tables around an open floor. · Corporate events: Rows facing one screen. · Markets: Stalls with room to walk between. |
| Events link | See all events |
| Spaces heading | Garden, hall, or a day that uses both |
| Spaces line | Start outside and finish indoors, or keep everyone in one place. |
| Spaces link | Compare the spaces |
| Guests heading | What guests mention |
| Guests list | A neat, well-kept place · Clean washrooms · A team that helps during the event · A quiet part of East Legon, near the airport and shops |
| Guests note | From five Google reviews read on 29 December 2026, in our own words. |
| Rating | 4.5 on Google from 478 reviews, checked 29 December 2026 |
| Gallery heading | Your photos would go here |
| Gallery link | See the gallery layout |
| Visit heading | Come and see it |
| Visit line | Call first, so someone is free to show you around. |
| Visit links | the phone number · Hours and directions |

### Events, `/events`

| Place | Text |
| --- | --- |
| Headline | What are you bringing together? |
| Line | Pick the closest one. You can change everything in the planner. |
| Cards | The four cards from Home, each with its own drawing |
| Last card | Something else: Tell us what it is, and start from the empty space. Links to `/?event=other#planner` |

### Event pages

All four share one template: breadcrumb, headline, line, a large drawing with a garden and hall switch, "How this is set up", "Settle these before you ask", the button, then links to two other events.

| | Weddings | Parties |
| --- | --- | --- |
| Headline | From the aisle to the last dance | Put the floor in the middle |
| Line | See the ceremony and the tables in one place before you book anything. | Birthdays, anniversaries and reunions, with the tables pulled back to leave room. |
| Set up 1 | The aisle leads straight to the stage, so everyone sees you arrive. | The open floor sits in front of the stage, where the music is. |
| Set up 2 | Round tables sit on both sides, close to the ceremony. | Tables form a ring, so people can sit and still watch the floor. |
| Set up 3 | String lights come on at dusk in the garden. | More guests add tables around the edge. The floor stays open. |
| Settle 1 | Ceremony and reception in one space, or one in each? | How many guests will want a seat at the same time? |
| Settle 2 | How many guests, including family who may bring others? | Live band, DJ or a speaker? |
| Settle 3 | If you choose the garden, what is the plan for rain? | What time does it need to end? |
| Button | Plan a wedding | Plan a party |
| Other events | Parties, Corporate events | Weddings, Markets |

| | Corporate events | Markets |
| --- | --- | --- |
| Headline | Every seat faces the speaker | Room to stop, and room to pass |
| Line | Conferences, launches and training days, laid out in rows. | Set out the stalls, then check that people can still walk between them. |
| Set up 1 | Two blocks of chairs leave a clear path down the middle. | Stalls stand in lines, so visitors pass each one. |
| Set up 2 | The screen and stage sit at the front, in view of every row. | The walkway stays open as you add more. |
| Set up 3 | More guests add rows at the back. | There is no stage, which leaves the whole floor for traders. |
| Settle 1 | Rows for a talk, or tables for group work? | How many traders, and does each bring a stall? |
| Settle 2 | What will you show on the screen, and who runs it? | Which stalls need power? |
| Settle 3 | Do guests need a second space for food or breaks? | When can traders arrive to set up? |
| Extra line | None | The Accra Goods Market was listed at Enclave Gardens in December 2023. |
| Button | Plan a corporate event | Plan a market |
| Other events | Markets, Parties | Corporate events, Weddings |

### Spaces, `/spaces`

| Place | Text |
| --- | --- |
| Headline | Garden, hall, or both |
| Line | Choose an event and see it in each space, side by side. |
| Control | The four event choices. Garden and hall drawings change together, side by side on desktop and stacked on phones |
| Garden heading | The garden |
| Garden text | For ceremonies, markets and evenings under the lights. Think about sun, rain and how far the sound carries. |
| Hall heading | The hall |
| Hall text | For talks, screens and dinners that should not depend on the weather. Think about where people queue and how they move between tables. |
| Both heading | One day, two spaces |
| Both text | A wedding could start in the garden and move into the hall for dinner. Ask whether both are free on your date. |
| Note | Illustration only, not the real floor plan. The venue will confirm sizes and what fits. |
| Button | Plan your event |

### Gallery, `/gallery`

| Place | Text |
| --- | --- |
| Headline | The best photos are already yours |
| Line | This page is ready for the venue's own pictures. Each space below says which photo would work best. |
| Garden | The garden by day · The garden after dark, lights on · A table, close up |
| Hall | The hall, empty and wide · The hall set for a wedding · The stage from the back row |
| Events | A couple arriving · A market from above · Guests on the dance floor |
| Label in each | Your photo here |

These are marked frames in different sizes, with a thin border and a simple line drawing. They must look planned, never like broken images. Use no stock photos.

### Visit, `/visit`

| Place | Text |
| --- | --- |
| Headline | Come and see it |
| Details | The existing phone, address, directions, hours and rating |
| Questions heading | Questions people ask first |
| Questions line | The answers come from the venue. These are the ones worth having ready. |
| Questions | How many guests fit in the garden, and in the hall? · What is included in the price? · Can we bring our own caterer and decorator? · Where do guests park? · What happens if it rains? · How do we hold a date, and is there a deposit? |
| Answer under each | The venue will answer this. |
| Button | Ask about a date, which goes to `/#enquiry` |

### Owner screen, `/owner`

| Place | Text |
| --- | --- |
| Label | Concept by Faisal. Not the official site. |
| Heading | Enquiries |
| Line | A sample of what the venue could see. Nothing here is a real booking. |
| Their own enquiry | Just now, from this browser |
| Invented ones | Sample |
| Statuses | New · Held · Booked · Declined |
| Actions | Hold date · Confirm booking · Decline · Undo |
| Clash | The {space} is already {held or booked} on this date. You can still continue. |
| No own enquiry yet | Plan an event first, and your enquiry will appear here. |
| Calendar heading | Dates |
| Reset | Clear and start again |
| Back | Back to the website |

## 6. Signature feature: set up the space

| Event | What the scene shows | Items at levels 1 to 5 |
| --- | --- | --- |
| Wedding | Round tables on both sides of an aisle, facing a stage | 4, 6, 8, 10, 12 tables |
| Party | Round tables around an open floor, with a stage | 4, 6, 8, 10, 12 tables |
| Corporate event | Rows of chairs facing a stage | 2, 3, 4, 5, 6 rows |
| Market | Stalls in lines with a walkway, no stage | 4, 6, 8, 10, 12 stalls |
| Something else | The empty space in daylight. Focus moves to the enquiry | None |

- **Guests:** a slider from 20 to 320 in steps of 20, where 320 means "300+".
- **Level:** up to 80 guests is 1, up to 140 is 2, up to 200 is 3, up to 260 is 4, and more is 5. It shows a mood, not a seat count.
- **First view:** Wedding, 120 guests, Garden. The page opens at dusk with the lights on.
- **Both:** shows the garden first. A two-button switch changes the scene, but the enquiry still says "Garden and hall".
- **For screen readers:** the SVG has `role="img"` and a label such as "Drawing of a garden at dusk set for a wedding". A polite live region announces a change once.

## 7. Enquiry and owner rules

- Dates run from tomorrow in Accra to 730 days after today, whatever the venue's opening hours are.
- A phone number may contain spaces, `+`, `-` and brackets. Count only digits: 8 to 15.
- Errors appear beside the field and are announced. Focus moves to the first one. Never clear what was typed.
- **Clash:** another enquiry on the same date is Held or Booked, and the spaces overlap. "Both" overlaps with everything. Show the warning, but never block the action.
- **Undo** returns Held, Booked or Declined to New.
- **Samples:** four, always dated in the future. Two share one date and overlap, one Booked and one New, so the owner can see the clash warning. The third is Held and the fourth is New.
- The calendar opens on the month of the visitor's own enquiry, or this month without one. Mark Held and Booked with a word or shape as well as a colour.
- **Clear and start again** removes the visitor's enquiry and restores the samples.

## 8. Technical build

### Setup

Run this in the folder that holds this file:

```bash
npx create-next-app@latest site --ts --app --tailwind --eslint --no-src-dir --use-npm --import-alias "@/*" --yes
cd site
npm i -D vitest playwright @playwright/test
npx playwright install chromium
```

If Chromium reports missing system libraries, ask Faisal to run `npx playwright install-deps chromium`, because it needs his password.

Add `"test": "vitest run"` and `"test:e2e": "playwright test"` to the scripts. Vitest runs `lib/**/*.test.ts`. Playwright runs `e2e/`, starts the site itself, and uses a 390 x 844 touch screen unless a test says otherwise.

### Files

```text
enclave_gardens_event_center/
  BUILD.md, CLAUDE.md, NOTES.md
  docs/OUTREACH.md         private contact log
  docs/screens/            screenshots
  data/business.json       public facts
  site/                    the only part ever deployed
    app/layout.tsx         fonts, metadata, concept label
    app/page.tsx           home
    app/owner/page.tsx     owner screen
    app/events/            all events, and one page for each
    app/spaces/, app/gallery/, app/visit/
    app/globals.css        both colour sets
    components/            ConceptLabel, Planner, EventScene, SceneItems,
                           EnquiryForm, VisitDetails, OwnerBoard, MonthCalendar,
                           SiteHeader, SiteFooter, HomeSections, EventCard,
                           SceneSwitch, SpaceCompare, PhotoFrame
    content/copy.ts        planner, enquiry and owner text
    content/pages.ts       text for the extra pages
    data/business.json     copy of data/business.json
    lib/types.ts           shared types
    lib/scene.ts           light, level, items, projection
    lib/enquiry.ts         dates and form rules
    lib/bookings.ts        samples, clashes, status changes
    lib/store.ts           saving in the tab
    e2e/                   browser tests
```

`Planner` holds the choices and passes them to `EventScene` and `EnquiryForm`. Phone, address, hours and rating always come from `business.json`.

### Shared types, `site/lib/types.ts`

```ts
export type EventType = "wedding" | "party" | "corporate" | "market" | "other";
export type Space = "garden" | "hall" | "both";
export type Light = "dusk" | "day";
export type Status = "new" | "held" | "booked" | "declined";

export interface Draft {
  eventType: EventType;
  otherEvent: string; // used only when eventType is "other"
  guests: number; // 20 to 320, where 320 means "300+"
  space: Space;
  date: string; // YYYY-MM-DD
  name: string;
  phone: string;
}

export interface Enquiry extends Draft {
  id: string;
  status: Status;
  sample: boolean;
}

export interface SceneItem {
  kind: "table" | "chairRow" | "stall" | "stage" | "aisle" | "openFloor";
  col: number; // near corner, in tiles
  row: number;
  w: number; // footprint, in tiles
  d: number;
}
```

### noindex header, in `site/next.config.ts`

Keep every option the setup command generated, then add:

```ts
async headers() {
  return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
},
```

### Time

Anything that depends on today runs in a client component after mount, with a neutral first render. Otherwise the server and browser can disagree.

## 9. Tasks

### Task 1: Foundation

**Files:** the setup output, `NOTES.md`, `app/layout.tsx`, `app/globals.css`, `app/page.tsx`, `components/ConceptLabel.tsx`, `components/VisitDetails.tsx`, `content/copy.ts`, `data/business.json`, `lib/types.ts`, `e2e/foundation.spec.ts`

**Produces:** the types above, `copy`, both colour sets, `<ConceptLabel />`, `<VisitDetails />`

- [x] Run `git init` in the project folder if it has no repository, then run the setup. If the setup created a repository inside `site/`, ask Faisal before removing it
- [x] Write `e2e/foundation.spec.ts`:

```ts
test("home is labelled, hidden from search and shows the right facts", async ({ page }) => {
  const res = await page.goto("/");
  expect(res!.headers()["x-robots-tag"]).toContain("noindex");
  await expect(page.getByText("Concept by Faisal. Not the official site.")).toBeVisible();
  await expect(page.getByRole("link", { name: "+233 23 410 1088" })).toHaveAttribute("href", "tel:+233234101088");
  await expect(page.getByText("3a Justice E.P. Sowah Ave, Accra, Ghana")).toBeVisible();
  await expect(page.getByText("4.5 on Google from 478 reviews, checked 29 December 2026")).toBeVisible();
});
```

- [x] Run `npm run test:e2e`. Expected: FAIL, because the label is missing
- [x] Build the layout, fonts, colour sets, copy, label, visit details and footer
- [x] Run `npm run test:e2e && npm run lint && npm run build`. Expected: all pass
- [x] Commit: `git commit -m "Set up the concept site"`

### Task 2: Scene rules

**Files:** `lib/scene.ts`, `lib/scene.test.ts`

**Produces:**

```ts
export function lightFor(event: EventType): Light;
export function guestLevel(guests: number): 1 | 2 | 3 | 4 | 5;
export function guestText(guests: number): string; // "About 120 guests" or "300+ guests"
export function sceneItems(event: EventType, guests: number): SceneItem[]; // sorted back to front
export function project(col: number, row: number): { x: number; y: number };
```

`project` is `x = 400 + (col - row) * 28` and `y = 150 + (col + row) * 14`. The floor then spans x 64 to 736 and y 150 to 486.

- [x] Write the tests:

```ts
test("light follows the event", () => {
  expect((["wedding", "party", "corporate", "market", "other"] as const).map(lightFor))
    .toEqual(["dusk", "dusk", "day", "day", "day"]);
});
test("guest levels and text", () => {
  expect([20, 80, 100, 140, 160, 200, 220, 260, 280, 320].map(guestLevel)).toEqual([1, 1, 2, 2, 3, 3, 4, 4, 5, 5]);
  expect(guestText(120)).toBe("About 120 guests");
  expect(guestText(320)).toBe("300+ guests");
});
test("item counts follow the table in section 6", () => {
  const count = (e: EventType, kind: SceneItem["kind"]) =>
    [80, 140, 200, 260, 320].map((g) => sceneItems(e, g).filter((i) => i.kind === kind).length);
  expect(count("wedding", "table")).toEqual([4, 6, 8, 10, 12]);
  expect(count("party", "table")).toEqual([4, 6, 8, 10, 12]);
  expect(count("corporate", "chairRow")).toEqual([2, 3, 4, 5, 6]);
  expect(count("market", "stall")).toEqual([4, 6, 8, 10, 12]);
  expect(count("market", "stage")).toEqual([0, 0, 0, 0, 0]);
  expect(sceneItems("other", 120)).toEqual([]);
});
test("items stay on the floor and never overlap", () => {
  for (const e of ["wedding", "party", "corporate", "market"] as const)
    for (let g = 20; g <= 320; g += 20) {
      const items = sceneItems(e, g);
      for (const i of items) {
        expect(i.col).toBeGreaterThanOrEqual(0);
        expect(i.row).toBeGreaterThanOrEqual(0);
        expect(i.col + i.w).toBeLessThanOrEqual(12);
        expect(i.row + i.d).toBeLessThanOrEqual(12);
      }
      items.forEach((a, n) => items.slice(n + 1).forEach((b) =>
        expect(a.col < b.col + b.w && b.col < a.col + a.w && a.row < b.row + b.d && b.row < a.row + a.d).toBe(false)));
    }
});
test("project maps the floor corners", () => {
  expect([project(0, 0), project(12, 0), project(0, 12), project(12, 12)])
    .toEqual([{ x: 400, y: 150 }, { x: 736, y: 318 }, { x: 64, y: 318 }, { x: 400, y: 486 }]);
});
```

- [x] Run `npm test`. Expected: FAIL, because the functions do not exist
- [x] Implement `lib/scene.ts`. Use fixed positions for each event, ordered so that a higher level adds items and never moves the earlier ones
- [x] Run `npm test`. Expected: PASS
- [x] Commit: `git commit -m "Add the scene rules"`

### Task 3: The drawing and the choices

**Files:** `components/Planner.tsx`, `components/EventScene.tsx`, `components/SceneItems.tsx`, `app/page.tsx`, `e2e/scene.spec.ts`

**Consumes:** Task 2

**Produces:** `<Planner />`, and `<EventScene event={EventType} guests={number} view={"garden" | "hall"} />`, which puts `data-kind` on every drawn item

- [x] Write `e2e/scene.spec.ts` with these tests:
  - `opens at dusk with a wedding`: `[data-light]` is `dusk`, and there are 6 `[data-kind="table"]`
  - `market turns the page to day`: after choosing Market, `[data-light]` is `day`, there are 6 `[data-kind="stall"]`, and no table
  - `more guests fill the space`: setting the slider to 320 gives 12 tables and the text "300+ guests"
  - `both switches between scenes`: after choosing Both, the image label contains "garden". After "See the hall", it contains "hall"
  - `something else goes to the enquiry`: its choice moves focus to `#enquiry`
  - `works by keyboard`: Tab and arrow keys can change event, guests and space
  - `fits a small phone`: at 360 px, `document.documentElement.scrollWidth` is at most 360
- [x] Run `npm run test:e2e`. Expected: FAIL
- [x] Draw the garden, the hall and every item. Build the choices as real radio groups and a range input. Add an empty `<section id="enquiry" tabIndex={-1}>` with its heading for Task 5
- [x] Run `npm run test:e2e`. Expected: PASS
- [x] Save screenshots of all five events in both spaces, at 390 px and 1440 px, in `docs/screens/`. Study them. Tables must read as tables on a phone, and dusk must feel warm, not muddy
- [x] Commit: `git commit -m "Draw the space"`
- [x] **STOP.** Show Faisal the screenshots and how to open the page. Approved on 29 December 2026

### Task 4: Enquiry, booking and saving rules

**Files:** `lib/enquiry.ts`, `lib/bookings.ts`, `lib/store.ts`, and a `.test.ts` for each

**Produces:**

```ts
// enquiry.ts
export type FieldError = "event" | "dateMissing" | "dateRange" | "name" | "phone";
export function todayInAccra(now?: Date): string; // YYYY-MM-DD
export function addDays(date: string, days: number): string;
export function validateDraft(draft: Draft, today: string): FieldError[]; // in form order

// bookings.ts
export function sampleEnquiries(today: string): Enquiry[];
export function findClash(all: Enquiry[], target: Enquiry): Enquiry | null;
export function setStatus(all: Enquiry[], id: string, status: Status): Enquiry[];

// store.ts: sessionStorage key "enclave-demo", with a copy in memory
export function loadEnquiries(today: string): Enquiry[]; // samples when empty or unreadable
export function saveEnquiries(all: Enquiry[]): void;
export function resetEnquiries(today: string): Enquiry[];
```

- [x] Write the tests. `ok` is a valid `Draft`: wedding, 120 guests, garden, `2027-02-20`, "Test", "+233 20 000 0000". `today` is `2027-01-12`. `enq(over)` builds an `Enquiry` from `ok`

```ts
test("today is the date in Accra, not on the visitor's phone", () => {
  expect(todayInAccra(new Date("2027-01-13T03:00:00+05:00"))).toBe("2027-01-12");
});
test("form rules", () => {
  expect(validateDraft(ok, today)).toEqual([]);
  expect(validateDraft({ ...ok, date: "" }, today)).toEqual(["dateMissing"]);
  expect(validateDraft({ ...ok, date: today }, today)).toEqual(["dateRange"]);
  expect(validateDraft({ ...ok, date: addDays(today, 1) }, today)).toEqual([]);
  expect(validateDraft({ ...ok, date: addDays(today, 730) }, today)).toEqual([]);
  expect(validateDraft({ ...ok, date: addDays(today, 731) }, today)).toEqual(["dateRange"]);
  expect(validateDraft({ ...ok, name: "  ", phone: "123" }, today)).toEqual(["name", "phone"]);
  expect(validateDraft({ ...ok, eventType: "other", otherEvent: " " }, today)).toEqual(["event"]);
});
test("clashes need the same date, an overlapping space and a held or booked status", () => {
  const target = enq({ id: "a", space: "both" });
  expect(findClash([target], target)).toBeNull();
  expect(findClash([target, enq({ id: "b", space: "hall", status: "held" })], target)?.id).toBe("b");
  expect(findClash([target, enq({ id: "b", space: "hall", status: "new" })], target)).toBeNull();
  expect(findClash([target, enq({ id: "b", space: "hall", status: "declined" })], target)).toBeNull();
  expect(findClash([target, enq({ id: "b", status: "booked", date: "2027-02-21" })], target)).toBeNull();
  const garden = enq({ id: "a", space: "garden" });
  expect(findClash([garden, enq({ id: "b", space: "hall", status: "booked" })], garden)).toBeNull();
});
test("samples are safe and show a clash", () => {
  const s = sampleEnquiries(today);
  expect(s).toHaveLength(4);
  expect(s.every((e) => e.sample && e.date > today && e.name.startsWith("Sample customer") && e.phone === "")).toBe(true);
  expect(s.some((e) => e.status === "new" && findClash(s, e)?.status === "booked")).toBe(true);
});
test("saving survives blocked storage", () => {
  vi.stubGlobal("sessionStorage", {
    getItem() { throw new Error("blocked"); },
    setItem() { throw new Error("blocked"); },
    removeItem() { throw new Error("blocked"); },
  });
  saveEnquiries([enq({ id: "mine" })]);
  expect(loadEnquiries(today).map((e) => e.id)).toEqual(["mine"]);
  expect(resetEnquiries(today)).toHaveLength(4);
});
```

- [x] Run `npm test`. Expected: FAIL
- [x] Implement the three files. Treat saved text that is not valid JSON as empty
- [x] Run `npm test`. Expected: PASS
- [x] Commit: `git commit -m "Add enquiry and booking rules"`

### Task 5: The enquiry

**Files:** `components/EnquiryForm.tsx`, `components/Planner.tsx`, `e2e/enquiry.spec.ts`

**Consumes:** Tasks 3 and 4. A sent enquiry is saved first in the list, with `status: "new"` and `sample: false`

- [x] Write `e2e/enquiry.spec.ts` with these tests:
  - `choices carry over`: Party, 200 guests and Hall appear in the summary line
  - `errors are shown and focused`: sending an empty form shows "Choose a date.", "Enter your name." and the phone error, with focus on the date
  - `changing the event keeps what was typed`: the name and phone remain after switching from Wedding to Market
  - `a double tap sends once`: double-clicking the send button saves one enquiry with `sample: false`
  - `nothing leaves the browser`: fail if any request during the whole flow goes to another origin
  - `the end screen is honest`: it shows "This is a demo. Nothing was sent to the venue." and a link to `/owner`
- [x] Run `npm run test:e2e`. Expected: FAIL
- [x] Build the form with real labels, `autocomplete` for name and phone, `inputmode="tel"`, and a native date input with `min` and `max`. Use Next's `Link` to `/owner`, so the in-memory copy survives
- [x] Run `npm run test:e2e`. Expected: PASS
- [x] Commit: `git commit -m "Add the sample enquiry"`

### Task 6: The owner screen

**Files:** `app/owner/page.tsx`, `components/OwnerBoard.tsx`, `components/MonthCalendar.tsx`, `e2e/owner.spec.ts`

**Consumes:** Task 4

- [x] Write `e2e/owner.spec.ts` with these tests:
  - `my enquiry is waiting`: after sending one on Home, it is first in the list and says "Just now, from this browser"
  - `holding a date marks the calendar`: "Hold date" changes the status to Held, and the calendar day says Held
  - `undo returns to new`: the status is New, and the day is no longer marked
  - `a clash warns but does not block`: the clashing sample shows the warning, and "Confirm booking" still works
  - `samples are labelled`: exactly four entries say "Sample"
  - `reset clears my enquiry`: only the four samples remain
  - `opened directly`: it shows the samples and "Plan an event first, and your enquiry will appear here."
  - `long text wraps`: with a name of 200 letters and no spaces, there is no sideways scroll at 360 px
- [x] Run `npm run test:e2e`. Expected: FAIL
- [x] Build the list and calendar. On phones the list comes first and the calendar second
- [x] Run `npm run test:e2e`. Expected: PASS
- [x] Take screenshots at 390 px and 1440 px, and fix what looks wrong
- [x] Commit: `git commit -m "Add the sample owner screen"`

### Task 7: Header, footer and page frame

**Files:** `components/SiteHeader.tsx`, `components/SiteFooter.tsx`, `content/pages.ts`, `components/Planner.tsx`, `app/page.tsx`, `e2e/pages.spec.ts`

**Produces:** `<SiteHeader />`, `<SiteFooter />`, and in `content/pages.ts`:

```ts
export type EventSlug = "weddings" | "parties" | "corporate" | "markets";
export interface EventPage {
  slug: EventSlug; event: EventType; name: string; card: string; headline: string; line: string;
  setUp: [string, string, string]; settle: [string, string, string];
  extra?: string; button: string; others: [EventSlug, EventSlug];
}
export const eventPages: Record<EventSlug, EventPage>;
```

- [x] Write `e2e/pages.spec.ts` with these tests:
  - `every page has the label, one main heading and noindex`: loop over all nine public pages, and `/owner`
  - `every page has its own title`: no two pages share a `<title>`
  - `no dead links`: follow every internal link from Home, and each returns 200
  - `the menu works on a phone`: it opens by tap and by keyboard, Escape closes it, and focus returns to the button
  - `the planner opens on the chosen event`: `/?event=market#planner` starts in daylight with stalls, and `/?event=nonsense` starts on Wedding
- [x] Run `npm run test:e2e`. Expected: FAIL
- [x] Build the header and footer in the dusk colours on every page, so they stay steady while the light changes. The venue name moves from the Home intro into the header
- [x] Give the planner `id="planner"`, and read `?event=` in its existing after-load effect
- [x] Check at 390 x 844 that the drawing and the event choices still fit on the first screen
- [x] Run the menu and planner tests. Expected: PASS. The page tests pass after Task 8
- [x] Commit: `git commit -m "Add the header, footer and page frame"`

### Task 8: Event, space, gallery and visit pages

**Files:** `app/events/page.tsx`, `app/events/[slug]/page.tsx`, `app/spaces/page.tsx`, `app/gallery/page.tsx`, `app/visit/page.tsx`, `components/EventCard.tsx`, `components/SceneSwitch.tsx`, `components/SpaceCompare.tsx`, `components/PhotoFrame.tsx`, `e2e/pages.spec.ts`

**Consumes:** `eventPages`, `EventScene`, `lightFor`, `VisitDetails`

- [ ] Add these tests:
  - `each event page shows its own event`: right headline, right drawing and right light, and its button opens the planner on that event
  - `spaces changes both drawings together`: choosing Market shows stalls in both
  - `the gallery is honest`: nine frames say "Your photo here", and the page has no `<img>`
  - `visit answers nothing it cannot know`: six questions, each with "The venue will answer this."
- [ ] Run `npm run test:e2e`. Expected: FAIL
- [ ] Build the pages. The four event pages are generated at build time, and an unknown name returns 404
- [ ] On an event page the whole page takes its event's light. On cards, each card sets its own `data-light`, so dusk and day sit side by side
- [ ] Several drawings can share a page, so make every SVG `id` in `SceneDefs` unique to its drawing
- [ ] Vary the layouts. Weddings and Markets put the drawing on the left, Parties and Corporate on the right
- [ ] Run `npm run test:e2e`. Expected: PASS
- [ ] Commit: `git commit -m "Add the event, space, gallery and visit pages"`

### Task 9: Fill out Home

**Files:** `app/page.tsx`, `components/HomeSections.tsx`, `e2e/pages.spec.ts`

- [ ] Add these tests:
  - `home leads to every main page`: there are links to all four event pages, Spaces, Gallery and Visit
  - `what guests mention is sourced`: the list and its note are both visible
- [ ] Run `npm run test:e2e`. Expected: FAIL
- [ ] In `e2e/foundation.spec.ts`, check the address on `/visit` instead of Home, and allow the phone link to appear more than once
- [ ] Build the sections in the order in section 5. The event cards show small drawings. The gallery section shows three frames
- [ ] Load drawings below the first screen without slowing it. They are plain SVG from the server, with no script
- [ ] Run `npm run test:e2e`. Expected: PASS
- [ ] Take screenshots of every page at 390 px and 1440 px. Look for three near-identical sections in a row, and vary them
- [ ] Commit: `git commit -m "Fill out the home page"`
- [ ] **STOP.** Show Faisal all the pages before the final check

### Task 10: Final check and handover

- [ ] Check 360, 390, 768 and 1440 px, and 200% zoom: no sideways scroll, cut-off text or covered buttons
- [ ] Complete the whole flow with the keyboard only, then once with reduced motion on
- [ ] Compare every fact on screen with section 1, and every sentence with section 5
- [ ] Run `npm test && npm run test:e2e && npm run lint && npm run build`. Expected: all pass with no warnings you caused
- [ ] Run Lighthouse on the production build (`npm run start`) for Home, one event page, Spaces and `/owner`. Record the scores in `NOTES.md`
- [ ] Save final screenshots in `docs/screens/`, and finish `NOTES.md`: what was built, decisions made, what is a sample
- [ ] Commit: `git commit -m "Finish the concept"`
- [ ] Tell Faisal it is ready, how to open it (`cd site && npm run dev`, then http://localhost:3000), and ask whether to deploy

## 10. Done means

- On a phone, someone can go from opening the page to seeing their enquiry on the owner screen without help
- Each event visibly changes both the drawing and the light
- The concept label and the noindex header are on every page
- Every page has its own purpose, and none is a dead end
- No request leaves the site during the whole flow
- No price, capacity, service claim or realistic invented person appears anywhere
- All tests pass, and Lighthouse mobile is 95 or more for performance and accessibility

## 11. Deploying

Only after Faisal says yes.

1. Deploy `site/` to his Vercel account as a new project named `enclave-gardens-concept`. The word "concept" stays in the address, so nobody takes it for the official site.
2. Open the live link on a phone. Check the label, the noindex header (`curl -sI <link> | grep -i x-robots-tag`) and the whole flow.
3. Record the link in `docs/OUTREACH.md`.

## 12. Unknown: ask the owner

- Who controls enclavegarden.com and its hosting
- The real spaces and how many people each holds
- Prices, and what is included
- How they take bookings today, and whether the garden and hall can be booked separately
- Where enquiries should go
- A logo file, and permission to use their photos

## 13. Private: how Faisal will pitch it

Claude: this section is background. Never put any of it on the site.

- **When:** Tuesday 12 January 2027, 15:00 in Pakistan, 10:00 in Accra. The reminder is in Google Calendar.
- **First, that same day:** open enclavegarden.com. If it works again, do not use the opening line below.
- **Also before calling:** look for the venue inside Facebook and Instagram, and work out the lowest acceptable price.
- **On the call:** mention the error, ask before sending the link, and give no price yet.
- **If they only want the old site fixed:** offer it as a small paid job, with the new site as the next step. Promise nothing until it is clear who controls the domain and hosting.

**Opening line, only if the error is still there**

> Hello, my name is Faisal, I'm a web developer. I tried to open enclavegarden.com and my browser showed a security warning, so I wanted to let you know. Is that your website? I also made a small sample of what a new one could do for the venue. May I send you the link?

**Message to send only after they say yes**

> Hello, this is Faisal, the web developer who called.
>
> Here is the sample for Enclave Gardens: [link]
>
> Choose an event and watch the space change, then send a sample enquiry. You will see how it would arrive on your side.
>
> It's only a sample, and nothing in it is live. If you like it, I can prepare the real one with your own photos and details.
>
> Faisal
> +92 303 0133325
> https://faisaldev-03.vercel.app/

**Rules in Ghana:** a legal guide says marketing by email, text or call needs consent first. Whether that covers a business's public number is not confirmed, so check before calling. Always say who you are, and stop if they say no. [Chambers guide](https://gpg-pdf.chambers.com/Advertising-and-Marketing-2025/160/). This is a pointer, not legal advice.

## 14. Sources

- Google Maps listing: name, phone, address, hours, rating, five reviews
- https://enclavegarden.com/getting-here/ (search result only, the site did not open)
- https://www.snapchat.com/place/enclave-gardens-event-center/b6c9196c-ed7c-11ed-8d43-3b024fd43e3a
- https://www.baraafrika.com/listings/enclave-gardens-event-center-accra
- https://www.tiktok.com/discover/accra-ghana-wedding-venues
- https://trybeafrica.com/events/the-accra-goods-market/
