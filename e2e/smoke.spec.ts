import { expect, test } from "@playwright/test";

const pages = [
    ["/", ".landing-page"],
    ["/gallery", ".gallery-page"],
    ["/new", ".kind-picker-page"],
    ["/edit/abc-123", ".editor-page"],
    ["/showcase/abc-123", ".showcase-page"],
];

for (const [path, selector] of pages) {
    test(`loads ${path}`, async ({ page }) => {
        const errors: string[] = [];
        page.on("pageerror", (error) => errors.push(error.message));
        page.on("console", (message) => {
            if (message.type() === "error") errors.push(message.text());
        });

        await page.goto(path);

        await expect(page).toHaveTitle("StupCard Creator");
        await expect(page.locator(`#app main${selector}`)).toBeAttached();
        expect(errors).toEqual([]);
    });
}
