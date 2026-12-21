import { rejects } from "node:assert";
import { resolve } from "node:dns";
import test from "playwright/test";

test('taking screenshot of viewport', async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    let header = await page.locator("div[class*='branding']");
    await page.screenshot({ path: "Screenshots/Photu.png" })

});

test('taking element screenshot', async ({ page }) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    let header = await page.locator("div[class*='branding']");
    await header.screenshot({ path: "Screenshots/element.png" })
});

test('taking full page screenshot', async ({ page }) => {
    await page.goto('https://www.myntra.com')

    await page.evaluate(async () => {

        let promise = new Promise((resolve) => {
            let height = document.body.scrollHeight

            let interval = setInterval(() => {
                if (height >= 0) {
                    window.scrollBy(0, 500)
                    height -= 500
                } else {
                    clearInterval(interval)
                    resolve("")
                }
            }, 2000)

        })

        await promise;


    })


    await page.screenshot({
        path: "Screenshots/fullpage.png",
        fullPage: true
    })

    await page.pause()

});