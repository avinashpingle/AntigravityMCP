import test from "playwright/test";

/*
test('handling single select dropdown list', async ({ page }) => {
    await page.goto('https://helloskillio.com/automation-practice/')
    await page.locator('select#country').selectOption('Australia')
    await page.pause()
});
*/

test('handling multi-select dropdown list', async ({ page }) => {
    await page.goto('https://helloskillio.com/automation-practice/')
    //await page.locator('select#skills').selectOption(['Java', 'Playwright'])
    //await page.locator('select#skills').selectOption([{ index: 1 }, { index: 2 }])
    await page.locator('select#skills').selectOption([{ value: 'Java' }, { value: 'Playwright' }])
    await page.pause();
});

