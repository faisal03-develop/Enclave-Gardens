// Tests use the dev server. To test a production build instead, start one and give its address:
// BASE_URL=http://localhost:3211 npm run test:e2e
import { defineConfig } from "@playwright/test";

// Not 3000: another project may already be running there.
const url = process.env.BASE_URL ?? "http://localhost:3210";

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  timeout: 15_000,
  expect: { timeout: 4_000 },
  forbidOnly: !!process.env.CI,
  use: {
    baseURL: url,
    actionTimeout: 4_000,
    browserName: "chromium",
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  },
  webServer: { command: "npm run dev -- -p 3210", url, reuseExistingServer: true },
});
