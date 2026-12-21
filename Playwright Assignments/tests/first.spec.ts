import test from "playwright/test";


/**
 * test function has two parameters: test title and test steps inside
 * arrow function
 * fixture: 
 */

//Object Destructuring
//TypeScript concept


test('this is my first test case', async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.pause()
    await page.getByRole('textbox', {
        name: 'username'
    }).fill('Admin')

});