import { expect, test, type Page } from "@playwright/test";

const light = (page: Page) => page.locator("main[data-light]");
const items = (page: Page, kind: string) => page.locator(`#planner [data-kind="${kind}"]`);
const choose = (page: Page, name: string) => page.getByText(name, { exact: true }).click();

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("opens at dusk with a wedding", async ({ page }) => {
  await expect(light(page)).toHaveAttribute("data-light", "dusk");
  await expect(items(page, "table")).toHaveCount(6);
  await expect(page.locator("#planner").getByRole("img")).toHaveAccessibleName("Drawing of a garden at dusk set for a wedding");
});

test("market turns the page to day", async ({ page }) => {
  await choose(page, "Market");
  await expect(light(page)).toHaveAttribute("data-light", "day");
  await expect(items(page, "stall")).toHaveCount(6);
  await expect(items(page, "table")).toHaveCount(0);
  await expect(page.locator("#planner").getByRole("status")).toHaveText("Drawing of a garden by day set for a market");
});

test("more guests fill the space", async ({ page }) => {
  await page.getByRole("slider").fill("320");
  await expect(items(page, "table")).toHaveCount(12);
  await expect(page.getByText("300+ guests", { exact: true })).toBeVisible();
});

test("both switches between scenes", async ({ page }) => {
  await choose(page, "Both");
  await expect(page.locator("#planner").getByRole("img")).toHaveAccessibleName(/garden/);
  await page.getByRole("button", { name: "See the hall" }).click();
  await expect(page.locator("#planner").getByRole("img")).toHaveAccessibleName(/hall/);
});

test("something else goes to the enquiry", async ({ page }) => {
  await choose(page, "Something else");
  await expect(page.locator("#enquiry")).toBeFocused();
  await expect(page.locator("#planner [data-kind]")).toHaveCount(0);
});

test("works by keyboard", async ({ page }) => {
  // Name, menu, main button, then the first choice.
  for (let n = 0; n < 4; n++) await page.keyboard.press("Tab");
  await expect(page.getByRole("radio", { name: "Wedding" })).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(items(page, "openFloor")).toHaveCount(1);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("slider")).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await expect(items(page, "table")).toHaveCount(8);
  await page.keyboard.press("Tab");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#planner").getByRole("img")).toHaveAccessibleName(/hall/);
});

test("arrow keys can pass over something else without being sent away", async ({ page }) => {
  await page.getByRole("radio", { name: "Market" }).focus();
  await page.keyboard.press("Space");
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("radio", { name: "Something else" })).toBeFocused();
});

test("choices made before the script loads still count", async ({ page }) => {
  let release = () => {};
  const held = new Promise<void>((resolve) => (release = resolve));
  await page.route(/\.js(\?|$)/, async (route) => {
    await held;
    await route.continue();
  });
  await page.goto("/", { waitUntil: "commit" });
  await page.getByRole("slider").fill("320");
  await choose(page, "Party");
  await choose(page, "Hall");
  release();
  await expect(items(page, "openFloor")).toHaveCount(1);
  await expect(items(page, "table")).toHaveCount(12);
  await expect(page.locator("#planner").getByRole("img")).toHaveAccessibleName(/hall/);
});

test.describe("small phone", () => {
  test.use({ viewport: { width: 360, height: 740 } });
  test("fits a small phone", async ({ page }) => {
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
    expect((await page.getByRole("banner").boundingBox())!.height).toBeLessThan(70); // the header stays on one line
  });
});
