import { defineConfig } from "@playwright/test";

// Not 3000: another project may already be running there.
const url = "http://localhost:3210";

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  use: {
    baseURL: url,
    browserName: "chromium",
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  },
  webServer: { command: "npm run dev -- -p 3210", url, reuseExistingServer: true },
});
