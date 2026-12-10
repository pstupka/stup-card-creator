import { defineConfig, devices } from "@playwright/test";

// A port of its own, so the tests never hit another app's dev server on 5173.
const port = 4180;

export default defineConfig({
    testDir: "./e2e",
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    reporter: [["list"], ["html", { open: "never" }]],
    use: {
        baseURL: `http://localhost:${port}`,
        trace: "on-first-retry",
    },
    projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
    webServer: {
        // CI tests the production build (built in an earlier workflow step);
        // locally the dev server starts faster.
        command: process.env.CI
            ? `yarn preview --port ${port} --strictPort`
            : `yarn dev --port ${port} --strictPort`,
        url: `http://localhost:${port}`,
    },
});
