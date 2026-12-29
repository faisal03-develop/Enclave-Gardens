import type { Page } from "@playwright/test";
import { addDays, todayInAccra } from "../lib/enquiry";
import type { Enquiry } from "../lib/types";

export const soon = () => addDays(todayInAccra(), 60);

export const choose = (page: Page, name: string) => page.getByText(name, { exact: true }).click();

export async function fillEnquiry(page: Page, over: { date?: string; name?: string; phone?: string } = {}) {
  await page.getByLabel("Date", { exact: true }).fill(over.date ?? soon());
  await page.getByLabel("Your name").fill(over.name ?? "Test");
  await page.getByLabel("Phone number").fill(over.phone ?? "+233 20 000 0000");
}

export const send = (page: Page) => page.getByRole("button", { name: "Send sample enquiry" });

export const saved = (page: Page): Promise<Enquiry[]> =>
  page.evaluate(() => JSON.parse(sessionStorage.getItem("enclave-demo") ?? "[]"));
