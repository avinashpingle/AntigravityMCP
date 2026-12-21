import test from "playwright/test";

test('test name', async ({ page }) => {

    await page.goto("https://helloskillio.com/automation-practice/")
    await page.locator("input#experience").fill("-0")
    await page.pause()
});
