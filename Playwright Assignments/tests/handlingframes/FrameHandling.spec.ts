import test, { FrameLocator } from "playwright/test";


test('Handling frames using frameLocator()', async ({ page }) => {

    await page.goto('file:///Volumes/extra/Testing%20Shastra/Assignments/FrameDemo/FrameDemo.html');
    let frame: FrameLocator = await page.frameLocator('iframe#frame_1');
    await frame.locator('input[name="fname"]').fill('Avinash')
    let innerFrame = await frame.frameLocator('iframe#frame-2')
    await innerFrame.locator('input[name="lname"]').fill('Pingale')
    await frame.locator('button[name="ok-btn"]').click()
    await page.pause()
    //Java Selenium Youtube: Day 1 -> Framework Development
});

test('Handling frames using frame() function', async ({ page }) => {
    await page.goto('file:///Volumes/extra/Testing%20Shastra/Assignments/FrameDemo/FrameDemo.html');
    await page.frame('frame_1')?.locator('input[name="fname"]').fill('Avinash')
    await page.pause()
});