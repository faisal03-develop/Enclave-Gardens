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

test("no dead links", async ({ page, request }) => {
  const seen = new Set(["/"]);
  for (const path of seen) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
    await page.goto(path);
    const links = await page.locator("a[href^='/']").evaluateAll((all) => all.map((a) => a.getAttribute("href")!));
    for (const href of links) seen.add(href.split("#")[0]);
  }
  for (const path of allPages) expect([...seen]).toContain(path);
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
