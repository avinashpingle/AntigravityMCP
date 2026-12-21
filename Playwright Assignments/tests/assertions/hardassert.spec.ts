import { test, expect } from "playwright/test";


test('Understanding hard asserts', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await page.locator('input[name="username"]').fill('invalid')
    await page.locator('input[name="password"]').fill('Invalid@123')
    await page.locator('button[type="submit"]').click()
    let actlMsg = await page.locator('//p[contains(@class,"alert-content")]').textContent();
    let value = 6;
    expect(value < 5).toBeTruthy()
    console.log("Continue....!")
    expect(5 > 6).toBeTruthy()
    expect("Hello").toBe("Hello")

});

test('soft assert example', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await page.locator('input[name="username"]').fill('Admin')
    expect(await page.locator('input[name="username"]')).toHaveValue('Avinash')

});

