import test from "playwright/test";


test('Handling simple alert', async ({ page }) => {

    await page.goto('https://helloskillio.com/automation-practice/');
    let msg = ""
    await page.on('dialog', async (dialog) => {
        msg = await dialog.message()
        await dialog.accept()
    })
    await page.locator('button#alertBtn').click()
    console.log(msg)
    await page.pause()

});

test('Handling Confimration Alert', async ({ page }) => {
    await page.goto('https://helloskillio.com/automation-practice/')
    await page.on('dialog', async (dialog) => {
        await dialog.accept()
    })

    await page.locator('button#confirmBtn').click()
    let msg = await page.locator('p#dialogResult').textContent()
    console.log(msg)
});

test('Handling prompt alert', async ({ page }) => {
    await page.goto('https://helloskillio.com/automation-practice/')
    await page.on('dialog', async (dialog) => {
        await dialog.accept('Avinash') //2 Actions, type and click on Ok

    })
    await page.locator('button#promptBtn').click()
    let msg = await page.locator('p#dialogResult').textContent()
    console.log("Message: ", msg)
});