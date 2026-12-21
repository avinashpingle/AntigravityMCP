import test, { expect } from "playwright/test";


test('test name', async ({ page }) => {

    await page.goto('file:///Volumes/extra/Testing%20Shastra/Assignments/Waits%20Assignment.html')
    await page.locator('input#name').fill('Avinash')
    await page.locator('button#btn-1').click()
    await expect(page.locator('')).toBeVisible({ timeout: 5000 })
});