import test from "playwright/test";


test('add cookies demo', async ({ context }) => {

    await context.addCookies([
        {
            name: "my-cookies",
            value: "blabla",
            url: "https://opensource-demo.orangehrmlive.com/web"
        }
    ])

    let page = await context.newPage();
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.pause()

});

test('get cookies demo', async ({ page }) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    let context = await page.context();
    console.log(await context.cookies())
});

test('delete cookies', async ({ page }) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    let context = await page.context();
    context.clearCookies();
    await page.pause()
});

test('login using cookies demo', async ({ browser }) => {
    let context1 = await browser.newContext();
    let page1 = await context1.newPage();
    await page1.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page1.locator('input[name="username"]').fill('admin')
    await page1.locator('input[name="password"]').fill('admin123')
    await page1.locator('button[type="submit"]').click()
    let cookies = await context1.cookies();

    //===========================================================================
    let context2 = await browser.newContext();
    await context2.addCookies(cookies)
    let page2 = await context2.newPage();
    await page2.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page1.pause()

});