import test from "playwright/test";

test('test name', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    await page.locator("p:has-text('Forgot')]").click()

    await page.pause()
});