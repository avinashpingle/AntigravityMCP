import test from "playwright/test";

test('press any single key', async ({ page }) => {
    await page.goto('https://helloskillio.com/automation-practice/')

    await page.locator('input#keyboardInput').click()
    await page.pause()
    await page.locator('input#keyboardInput').press('Tab')
    await page.pause()
});

test('press combination of keys', async ({ page }) => {
    await page.goto('https://helloskillio.com/automation-practice/')
    await page.locator('input#keyboardInput').click()
    await page.pause()
    await page.locator('input#keyboardInput').press('Shift + A')
    await page.pause()
});