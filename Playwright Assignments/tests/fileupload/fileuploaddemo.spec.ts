import test from "playwright/test";


test('uploading file', async ({ page }) => {

    await page.goto('https://helloskillio.com/automation-practice/');
    await page.locator('input#multipleFiles').setInputFiles(['Sample.txt', 'Sample1.txt'])
    await page.pause()

});