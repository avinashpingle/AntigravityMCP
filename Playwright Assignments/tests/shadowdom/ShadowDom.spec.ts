import test from "playwright/test";


test('test name', async ({ page }) => {

    await page.goto("https://helloskillio.com/automation-practice/")

    await page.locator("//button[@id='shadowButton']").click();
    let msg = await page.locator("span#shadowText").textContent();
    console.log(msg)
    //
    //
});