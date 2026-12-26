import { defineConfig, devices } from "@playwright/test";

// Looks at the production build, so run `bun run build` first. SITE points
// the tests at a site that is already running.
const site = process.env.SITE ?? "http://localhost:4403";

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: { baseURL: site, trace: "retain-on-failure" },
  projects: [
    {
      name: "desktop",
      use: {
        ...devices["Desktop Chrome"],
        // The full browser. The small headless one can't play AV1.
        channel: "chromium",
        viewport: { width: 1440, height: 900 },
      },
    },
    { name: "phone", use: devices["iPhone 15"] },
  ],
  webServer: process.env.SITE
    ? undefined
    : {
        command: "bunx astro preview --port 4403 --ignore-lock",
        url: site,
        reuseExistingServer: true,
      },
});
