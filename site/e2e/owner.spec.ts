import { expect, test, type Page } from "@playwright/test";
import { fillEnquiry, send, soon } from "./helpers";

const entries = (page: Page) => page.getByRole("main").getByRole("listitem");
const day = (page: Page, date: string) => page.locator(`td[data-date="${date}"]`);

async function sendOne(page: Page, over: Parameters<typeof fillEnquiry>[1] = {}) {
  await page.goto("/");
  await fillEnquiry(page, over);
  await send(page).click();
  await page.getByRole("link", { name: "See it on the owner's screen" }).click();
  await expect(page.getByRole("heading", { name: "Enquiries", level: 1 })).toBeVisible();
}

test("my enquiry is waiting", async ({ page }) => {
  await sendOne(page);
  await expect(entries(page)).toHaveCount(5);
  await expect(entries(page).first()).toContainText("Just now, from this browser");
  await expect(entries(page).first()).toContainText("Test");
  await page.reload();
  await expect(entries(page).first()).toContainText("Just now, from this browser");
});

test("holding a date marks the calendar", async ({ page }) => {
  await sendOne(page);
  await expect(day(page, soon())).not.toContainText("Held");
  await entries(page).first().getByRole("button", { name: "Hold date" }).click();
  await expect(entries(page).first().getByText("Held", { exact: true })).toBeVisible();
  await expect(day(page, soon())).toContainText("Held");
  await expect(entries(page).first().getByRole("button", { name: "Undo" })).toBeFocused();
});

test("undo returns to new", async ({ page }) => {
  await sendOne(page);
  await entries(page).first().getByRole("button", { name: "Confirm booking" }).click();
  await expect(day(page, soon())).toContainText("Booked");
  await entries(page).first().getByRole("button", { name: "Undo" }).click();
  await expect(entries(page).first().getByText("New", { exact: true })).toBeVisible();
  await expect(day(page, soon())).not.toContainText(/Held|Booked/);
});

test("a clash warns but does not block", async ({ page }) => {
  await page.goto("/owner");
  const clashing = entries(page).filter({ hasText: "You can still continue." });
  await expect(clashing).toHaveCount(1);
  await expect(clashing).toContainText("already booked on this date");
  const name = (await clashing.getByRole("heading").textContent())!;
  await clashing.getByRole("button", { name: "Confirm booking" }).click();
  await expect(entries(page).filter({ hasText: name }).getByText("Booked", { exact: true })).toBeVisible();
});

test("samples are labelled", async ({ page }) => {
  await sendOne(page);
  await expect(page.getByText("Sample", { exact: true })).toHaveCount(4);
});

test("reset clears my enquiry", async ({ page }) => {
  await sendOne(page);
  await page.getByRole("button", { name: "Clear and start again" }).click();
  await expect(entries(page)).toHaveCount(4);
  await expect(page.getByText("Just now, from this browser")).toHaveCount(0);
  await page.goBack();
  await expect(page.getByRole("button", { name: "Send sample enquiry" })).toBeVisible();
});

test("opened directly", async ({ page }) => {
  await page.goto("/owner");
  await expect(entries(page)).toHaveCount(4);
  await expect(page.getByText("Plan an event first, and your enquiry will appear here.")).toBeVisible();
  await expect(page.getByRole("main")).toHaveAttribute("data-light", "day");
});

test("reaches the owner screen when storage is blocked", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "sessionStorage", { get() { throw new Error("blocked"); } });
  });
  await sendOne(page);
  await expect(entries(page).first()).toContainText("Just now, from this browser");
});

test.describe("small phone", () => {
  test.use({ viewport: { width: 360, height: 740 } });
  test("long text wraps", async ({ page }) => {
    await sendOne(page, { name: "x".repeat(200) });
    await expect(entries(page)).toHaveCount(5);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
    const name = await entries(page).first().getByRole("heading").boundingBox();
    expect(name!.x + name!.width).toBeLessThanOrEqual(360);
  });
});
