import {
  defineConfig,
  devices,
} from "@playwright/test";

const baseURL =
  process.env.PLAYWRIGHT_BASE_URL ??
  "http://127.0.0.1:3100";

export default defineConfig({
  testDir: "./tests",

  fullyParallel: false,
  workers: 1,
  retries: 0,

  reporter: "list",

  use: {
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },

  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
      },
    },
  ],

  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : {
        command:
          "npm run start -- --hostname 127.0.0.1 --port 3100",

        url: "http://127.0.0.1:3100",

        reuseExistingServer: false,

        timeout: 120_000,
      },
});
