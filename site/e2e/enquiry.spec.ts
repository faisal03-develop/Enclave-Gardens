import { expect, test } from "@playwright/test";
import { choose, fillEnquiry, saved, send, soon } from "./helpers";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("choices carry over", async ({ page }) => {
  await choose(page, "Party");
  await page.getByRole("slider").fill("200");
  await choose(page, "Hall");
  await expect(page.getByText("Party, about 200 guests, hall", { exact: true })).toBeVisible();
  await choose(page, "Both");
  await expect(page.getByText("Party, about 200 guests, garden and hall", { exact: true })).toBeVisible();
});

test("something else needs its own words", async ({ page }) => {
  await choose(page, "Something else");
  await expect(page.getByText("About 120 guests, garden", { exact: true })).toBeVisible();
  await send(page).click();
  await expect(page.getByText("Tell us what you are planning.")).toBeVisible();
  const field = page.getByRole("textbox", { name: "What are you planning?" });
  await expect(field).toBeFocused();
  await field.fill("Book launch");
  await expect(page.getByText("Tell us what you are planning.")).toBeHidden();
  await expect(page.getByText("Book launch, about 120 guests, garden", { exact: true })).toBeVisible();
});

test("errors are shown and focused", async ({ page }) => {
  await send(page).click();
  await expect(page.getByText("Choose a date.", { exact: true })).toBeVisible();
  await expect(page.getByText("Enter your name.")).toBeVisible();
  await expect(page.getByText("Enter a phone number with 8 to 15 digits.")).toBeVisible();
  await expect(page.getByLabel("Date", { exact: true })).toBeFocused();
  await expect(page.getByLabel("Date", { exact: true })).toHaveAccessibleDescription("Choose a date.");
  expect(await saved(page)).toEqual([]);
});

test("changing the event keeps what was typed", async ({ page }) => {
  await fillEnquiry(page, { name: "Ama", phone: "12345678" });
  await choose(page, "Market");
  await expect(page.getByLabel("Your name")).toHaveValue("Ama");
  await expect(page.getByLabel("Phone number")).toHaveValue("12345678");
  await expect(page.getByLabel("Date", { exact: true })).toHaveValue(soon());
});

test("a double tap sends once", async ({ page }) => {
  await fillEnquiry(page);
  await send(page).dblclick();
  await expect(page.getByText("This is a demo. Nothing was sent to the venue.")).toBeVisible();
  const own = (await saved(page)).filter((e) => !e.sample);
  expect(own).toHaveLength(1);
  expect((await saved(page))[0]).toMatchObject({ sample: false, status: "new", name: "Test", eventType: "wedding" });
});

test("nothing leaves the browser", async ({ page }) => {
  const elsewhere: string[] = [];
  const { host } = new URL(page.url());
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (/^(https?|wss?):$/.test(url.protocol) && url.host !== host) elsewhere.push(request.url());
    if (request.method() !== "GET" && url.host === host && !url.pathname.startsWith("/__nextjs")) elsewhere.push(`${request.method()} ${request.url()}`);
  });
  await page.reload();
  await choose(page, "Market");
  await fillEnquiry(page);
  await send(page).click();
  await page.getByRole("link", { name: "See it on the owner's screen" }).click();
  await page.waitForURL("**/owner");
  await page.waitForLoadState("networkidle");
  expect(elsewhere).toEqual([]);
});

test("the end screen is honest", async ({ page }) => {
  await fillEnquiry(page);
  await send(page).click();
  await expect(page.getByRole("heading", { name: "Your sample enquiry is ready" })).toBeFocused();
  await expect(page.getByText("This is a demo. Nothing was sent to the venue.")).toBeVisible();
  await expect(page.getByRole("link", { name: "See it on the owner's screen" })).toHaveAttribute("href", "/owner");
  await page.getByRole("button", { name: "Plan another event" }).click();
  await expect(page.getByLabel("Your name")).toHaveValue("");
});

test("sending before the script loads puts nothing in the address", async ({ page }) => {
  let release = () => {};
  const held = new Promise<void>((resolve) => (release = resolve));
  await page.route(/\.js(\?|$)/, async (route) => {
    await held;
    await route.continue();
  });
  await page.goto("/", { waitUntil: "commit" });
  await page.getByLabel("Your name").fill("Ama");
  await send(page).click();
  await page.waitForTimeout(300);
  expect(new URL(page.url()).pathname + new URL(page.url()).search).toBe("/");
  release();
  await expect(page.getByLabel("Date", { exact: true })).toHaveAttribute("max", /^\d{4}-\d{2}-\d{2}$/);
  await expect(page.getByLabel("Your name")).toHaveValue("Ama");
});
