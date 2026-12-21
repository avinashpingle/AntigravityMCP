import test, { Locator } from "playwright/test";

/*
test('mouse hover assignment', async ({ page }) => {

    await page.goto('https://helloskillio.com/automation-practice/');
    await page.locator('button#hoverTarget').hover();
    await page.pause()
});
*/
/*
test('double click using', async ({ page }) => {
    await page.goto('https://helloskillio.com/automation-practice/');
    await page.locator('button#doubleClickTarget').dblclick();
    let msg = await page.locator('p#mouseResult').textContent();
    console.log(msg)
    await page.pause()
});
*/



test('Mouse Right click ', async ({ page }) => {

    await page.goto('https://helloskillio.com/automation-practice/');
    await page.locator('button#rightClickTarget').click({ button: "right" })
    let msg = await page.locator('p#mouseResult').textContent();
    console.log(msg)
    await page.pause()
});

test('drag and drop', async ({ page }) => {
    await page.goto('https://helloskillio.com/automation-practice/')
    let dragSrc: Locator = await page.locator('div#dragItem');
    let dragDest: Locator = await page.locator('div#dropZone');
    dragSrc.click() //preset. visible, clickable 30sec, TimeoutError
    await page.pause()
});