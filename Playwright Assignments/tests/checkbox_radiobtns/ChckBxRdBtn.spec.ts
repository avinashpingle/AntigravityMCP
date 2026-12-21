import test from "playwright/test";


test('test name', async ({ page }) => {

    await page.goto('https://helloskillio.com/automation-practice/');
    await page.locator('input#playwright').check()
    await page.pause()
});