import test, { Locator } from "playwright/test";


test('Handling static web table', async ({ page }) => {
    let studentName = "Priya"
    await page.goto('https://helloskillio.com/automation-practice/')
    let score = await page.locator('table#studentTable>tbody>tr:nth-child(3)>td:nth-child(4)').textContent();
    console.log("Score is: ", score)
});


test('Handling Dynamic Web tables', async ({ page }) => {

    let browser = 'Chrome'
    let param = 'Network'
    await page.goto("https://helloskillio.com/automation-practice/");

    let browserLocators: Locator[] = await page.locator('table#dynamicBrowserTable>tbody>tr>td:nth-child(1)').all();

    for (let row = 0; row < browserLocators.length; row++) {
        let browserName = await browserLocators[row].textContent()
        if (browserName === browser) {
            let colLocators = await page.locator('table#dynamicBrowserTable>thead>tr>th').all()
            for (let col = 0; col < colLocators.length; col++) {
                let paramName = await colLocators[col].textContent();
                if (paramName?.includes(param)) {
                    let score = await page.locator('table#dynamicBrowserTable>tbody>tr:nth-child(' + (row + 1) + ')>td:nth-child(' + (col + 1) + ')').textContent();
                    console.log("Network usage of Edge is: " + score)
                    await page.pause()
                    break;
                }
            }
        }
    }


});