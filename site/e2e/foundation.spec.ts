import { expect, test } from "@playwright/test";

test("home is labelled, hidden from search and shows the right facts", async ({ page }) => {
  const res = await page.goto("/");
  expect(res!.headers()["x-robots-tag"]).toContain("noindex");
  await expect(page.getByText("Concept by Faisal. Not the official site.")).toBeVisible();
  await expect(page.getByRole("link", { name: "+233 23 410 1088" }).first()).toHaveAttribute("href", "tel:+233234101088");
  await page.goto("/visit");
  await expect(page.getByText("3a Justice E.P. Sowah Ave, Accra, Ghana")).toBeVisible();
  await expect(page.getByText("4.5 on Google from 478 reviews, checked 29 December 2026")).toBeVisible();
});
