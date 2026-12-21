import test from "playwright/test";

test('test name', async ({ browser }) => {

    let context = await browser.newContext(

        {
            ignoreHTTPSErrors: true
        }
    );

    let page = await context.newPage();
    await page.goto("https://expired.badssl.com/")
    await page.pause()


});