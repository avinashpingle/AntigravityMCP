import test, { Page } from "playwright/test";


test('test name', async ({ context, page }) => {

    await page.goto('https://helloskillio.com/automation-practice/');

    await page.locator('button#openWindowsBtn').click()

    let pages: Page[] = await context.pages()
    pages.splice(0, 1)
    console.log("There are " + pages.length + " pages")
    for (const pg of pages) {
        await pg.getByRole('button').click()
        let msg = await pg.getByRole('heading').textContent();
        console.log(msg)
    }

});