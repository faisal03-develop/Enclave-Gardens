import { expect, test } from "@playwright/test";
import { choose, fillEnquiry } from "./helpers";

const publicPages = [
  "/", "/events", "/events/weddings", "/events/parties", "/events/corporate", "/events/markets", "/spaces", "/gallery", "/visit",
];
const allPages = [...publicPages, "/owner"];

test("every page has the label, one main heading and noindex", async ({ page }) => {
  for (const path of allPages) {
    const res = await page.goto(path);
    expect(res!.status(), path).toBe(200);
    expect(res!.headers()["x-robots-tag"], path).toContain("noindex");
    await expect(page.locator('meta[name="robots"]').first(), path).toHaveAttribute("content", /noindex/);
    await expect(page.getByText("Concept by Faisal. Not the official site."), path).toBeInViewport();
    await expect(page.getByRole("heading", { level: 1 }), path).toHaveCount(1);
    await expect(page.getByRole("banner"), path).toHaveCount(path === "/owner" ? 0 : 1);
    await expect(page.getByRole("contentinfo"), path).toHaveCount(1);
  }
});

test("every page has its own title", async ({ page }) => {
  const titles = [];
  for (const path of allPages) {
    await page.goto(path);
    titles.push(await page.title());
  }
  expect(new Set(titles).size).toBe(allPages.length);
});

test("no dead links", async ({ request }) => {
  const seen = new Set<string>();
  let next = ["/"];
  while (next.length > 0) {
    next.forEach((path) => seen.add(path));
    const found = await Promise.all(next.map(async (path) => {
      const res = await request.get(path);
      expect(res.status(), path).toBe(200);
      const html = await res.text();
      const links = [...html.matchAll(/<a [^>]*?href="(\/[^"]*)"/g)].map((match) => match[1].replaceAll("&amp;", "&"));
      expect(links.length, path).toBeGreaterThan(0);
      return links;
    }));
    next = [...new Set(found.flat().map((href) => href.split("#")[0]))].filter((path) => !seen.has(path));
  }
  for (const path of allPages) expect([...seen]).toContain(path);
  const home = await (await request.get("/")).text();
  for (const id of ["planner", "enquiry"]) expect(home).toContain(`id="${id}"`);
});

test("the menu works on a phone", async ({ page }) => {
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu" });
  const spaces = page.getByRole("banner").getByRole("link", { name: "Spaces" });
  await expect(page.getByRole("banner").getByRole("link", { name: "Plan your event" })).toBeVisible();
  await expect(spaces).toBeHidden();
  await menu.tap();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await expect(spaces).toBeVisible();
  await menu.tap();
  await expect(spaces).toBeHidden();
  await menu.focus();
  await page.keyboard.press("Enter");
  await expect(spaces).toBeVisible();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Escape");
  await expect(spaces).toBeHidden();
  await expect(menu).toBeFocused();
});

test("the planner opens on the chosen event", async ({ page }) => {
  await page.goto("/?event=market#planner");
  await expect(page.locator("main[data-light]")).toHaveAttribute("data-light", "day");
  await expect(page.locator('#planner [data-kind="stall"]')).toHaveCount(6);
  await page.goto("/?event=nonsense");
  await expect(page.getByRole("radio", { name: "Wedding" })).toBeChecked();
  await expect(page.locator("main[data-light]")).toHaveAttribute("data-light", "dusk");
});

test("changing a linked event keeps what was typed and tidies the address", async ({ page }) => {
  await page.goto("/?event=market#planner");
  await expect(page.locator('#planner [data-kind="stall"]')).toHaveCount(6);
  await fillEnquiry(page);
  await choose(page, "Party");
  await expect(page.getByLabel("Your name")).toHaveValue("Test");
  expect(new URL(page.url()).search).toBe("");
});

test("each event page shows its own event", async ({ page }) => {
  const expected = [
    { slug: "weddings", h1: "From the aisle to the last dance", light: "dusk", kind: "aisle", button: "Plan a wedding", radio: "Wedding" },
    { slug: "parties", h1: "Put the floor in the middle", light: "dusk", kind: "openFloor", button: "Plan a party", radio: "Party" },
    { slug: "corporate", h1: "Every seat faces the speaker", light: "day", kind: "chairRow", button: "Plan a corporate event", radio: "Corporate event" },
    { slug: "markets", h1: "Room to stop, and room to pass", light: "day", kind: "stall", button: "Plan a market", radio: "Market" },
  ];
  for (const { slug, h1, light, kind, button, radio } of expected) {
    await page.goto(`/events/${slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(h1);
    await expect(page.locator("main")).toHaveAttribute("data-light", light);
    const drawing = page.locator("figure").first();
    await expect(drawing.locator(`[data-kind="${kind}"]`).first()).toBeAttached();
    await expect(drawing.getByRole("img")).toHaveAccessibleName(/garden/);
    await drawing.getByRole("button", { name: "See the hall" }).click();
    await expect(drawing.getByRole("img")).toHaveAccessibleName(/hall/);
    await page.getByRole("link", { name: button }).click();
    await page.waitForURL(/#planner/);
    await expect(page.getByRole("radio", { name: radio })).toBeChecked();
  }
});

test("an unknown event is not found", async ({ page }) => {
  expect((await page.goto("/events/funfairs"))!.status()).toBe(404);
  await expect(page.getByText("Concept by Faisal. Not the official site.")).toBeVisible();
});

test("spaces changes both drawings together", async ({ page }) => {
  await page.goto("/spaces");
  await choose(page, "Market");
  await expect(page.locator("main")).toHaveAttribute("data-light", "day");
  const drawings = page.locator("main figure");
  await expect(drawings).toHaveCount(2);
  for (const n of [0, 1]) await expect(drawings.nth(n).locator('[data-kind="stall"]').first()).toBeAttached();
  await expect(drawings.nth(0).getByRole("img")).toHaveAccessibleName(/garden/);
  await expect(drawings.nth(1).getByRole("img")).toHaveAccessibleName(/hall/);
});

test("the gallery is honest", async ({ page }) => {
  await page.goto("/gallery");
  await expect(page.getByText("Your photo here", { exact: true })).toHaveCount(9);
  await expect(page.locator("img")).toHaveCount(0);
});

test("visit answers nothing it cannot know", async ({ page }) => {
  await page.goto("/visit");
  await expect(page.getByRole("term").filter({ hasText: "?" })).toHaveCount(6);
  await expect(page.getByText("The venue will answer this.", { exact: true })).toHaveCount(6);
  await expect(page.getByText("3a Justice E.P. Sowah Ave, Accra, Ghana")).toBeVisible();
  await page.getByRole("link", { name: "Ask about a date" }).click();
  await expect(page.getByRole("heading", { name: "Ask about a date" })).toBeInViewport();
});

test("every drawing has ids of its own", async ({ page }) => {
  for (const path of ["/events", "/spaces", "/events/weddings"]) {
    await page.goto(path);
    const ids = await page.locator("svg [id]").evaluateAll((all) => all.map((el) => el.id));
    expect(ids.length, path).toBeGreaterThan(1);
    expect(new Set(ids).size, path).toBe(ids.length);
    const broken = await page.locator("svg use").evaluateAll((all) =>
      all.filter((el) => !document.getElementById(el.getAttribute("href")!.slice(1))).length);
    expect(broken, path).toBe(0);
  }
});

test.describe("small phone", () => {
  test.use({ viewport: { width: 360, height: 740 } });
  test("no page scrolls sideways", async ({ page }) => {
    for (const path of allPages) {
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(360);
    }
  });
});

test("a second event page still sets the planner", async ({ page }) => {
  await page.goto("/events/markets");
  await page.getByRole("link", { name: "Plan a market" }).click();
  await expect(page.getByRole("radio", { name: "Market" })).toBeChecked();
  await page.getByRole("contentinfo").getByRole("link", { name: "Events" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("What are you bringing together?");
  await page.getByRole("link", { name: /^Parties/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Put the floor in the middle");
  await page.getByRole("link", { name: "Plan a party" }).click();
  await expect(page.getByRole("radio", { name: "Party" })).toBeChecked();
  await expect(page.locator("#planner:visible")).toBeInViewport();
  await expect(page.locator("main:visible")).toHaveAttribute("data-light", "dusk");
});

test("home leads to every main page", async ({ page }) => {
  await page.goto("/");
  const main = page.getByRole("main");
  for (const href of ["/events/weddings", "/events/parties", "/events/corporate", "/events/markets", "/events", "/spaces", "/gallery", "/visit"]) {
    await expect(main.locator(`a[href="${href}"]`), href).toBeVisible();
  }
  await expect(main.getByText("Your photo here", { exact: true })).toHaveCount(3);
});

test("what guests mention is sourced", async ({ page }) => {
  await page.goto("/");
  const section = page.getByRole("region", { name: "What guests mention" });
  await expect(section.getByRole("listitem")).toHaveCount(4);
  await expect(section.getByText("From five Google reviews read on 29 December 2026, in our own words.")).toBeVisible();
  await expect(section.getByText("4.5 on Google from 478 reviews, checked 29 December 2026")).toBeVisible();
});

test("cards keep their own light when the page changes", async ({ page }) => {
  await page.goto("/");
  await choose(page, "Market");
  await expect(page.locator("main[data-light]")).toHaveAttribute("data-light", "day");
  await expect(page.locator('main a[href="/events/weddings"]')).toHaveAttribute("data-light", "dusk");
  await expect(page.locator('main a[href="/events/weddings"] .lit').first()).toHaveCSS("opacity", "1");
  await expect(page.locator("#planner .lit").first()).toHaveCSS("opacity", "0");
});

test.describe("tablet", () => {
  test.use({ viewport: { width: 768, height: 1024 } });
  test("the header and the phone number stay on one line", async ({ page }) => {
    await page.goto("/");
    const events = await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Events" }).boundingBox();
    const plan = await page.getByRole("banner").getByRole("link", { name: "Plan your event" }).boundingBox();
    expect(Math.abs(events!.y + events!.height / 2 - plan!.y - plan!.height / 2)).toBeLessThan(4);
    const name = await page.getByRole("banner").getByRole("link", { name: "Enclave Gardens Event Center" }).locator("span").boundingBox();
    expect(name!.height, "the name takes two lines at most").toBeLessThan(50);
    const phone = await page.getByRole("main").getByRole("link", { name: "+233 23 410 1088" }).boundingBox();
    expect(phone!.height).toBeLessThan(70);
  });
});

test("headings never skip a level", async ({ page }) => {
  for (const path of allPages) {
    await page.goto(path);
    if (path === "/owner") await expect(page.getByText("Sample customer 1")).toBeVisible();
    const levels = await page.evaluate(() => [...document.querySelectorAll("h1, h2, h3")].filter((e) => e.checkVisibility()).map((e) => Number(e.tagName[1])));
    expect(levels.every((level, n) => level <= (levels[n - 1] ?? 0) + 1), `${path} ${levels}`).toBe(true);
  }
});

test("every link and button is big enough to tap", async ({ page }) => {
  for (const path of allPages) {
    await page.goto(path);
    const small = await page.evaluate(() =>
      [...document.querySelectorAll("a[href], button, summary")]
        .filter((e) => e.checkVisibility())
        .map((e) => ({ text: e.textContent, box: e.getBoundingClientRect() }))
        .filter(({ box }) => box.width < 43.5 || box.height < 43.5)
        .map(({ text }) => text),
    );
    expect(small, path).toEqual([]);
  }
});

test("text at twice the size is not cut off", async ({ page }) => {
  for (const path of allPages) {
    await page.goto(path);
    if (path === "/owner") await expect(page.getByText("Sample customer 1")).toBeVisible();
    await page.addStyleTag({ content: "html { font-size: 200% !important }" });
    const cut = await page.evaluate(() => {
      const width = document.documentElement.clientWidth;
      return [...document.querySelectorAll("h1, h2, h3, p, a, label, legend, li, th, td")]
        .filter((e) => e.checkVisibility() && !e.closest("svg"))
        .filter((e) => {
          const scrolls = e.closest("[data-scrolls]");
          return (!scrolls && e.getBoundingClientRect().right > width + 1) || (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== "inline");
        })
        .map((e) => `${e.tagName} ${e.textContent?.slice(0, 30)}`);
    });
    expect(cut, path).toEqual([]);
  }
});

test("the date field shows focus on every part of it", async ({ page }) => {
  await page.goto("/");
  const date = page.getByLabel("Date", { exact: true });
  await date.focus();
  for (let part = 0; part < 4; part++) {
    await expect(date).toHaveCSS("outline-style", "solid");
    await page.keyboard.press("Tab");
  }
});
