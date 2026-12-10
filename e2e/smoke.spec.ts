import { expect, test } from "@playwright/test";

test("loads the app at /", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
    });

    await page.goto("/");

    await expect(page).toHaveTitle("StupCard Creator");
    await expect(page.locator("#app main")).toBeAttached();
    expect(errors).toEqual([]);
});
