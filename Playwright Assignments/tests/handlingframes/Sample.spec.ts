import { test, Page, expect } from "@playwright/test";

test('Find cheapest chocolate', async ({ context, page }) => {

    await page.goto(
        'https://avinashpingle.github.io/ChocolateQuestion/'
    );

    await page.getByRole('button', {
        name: 'Display All'
    }).click();

    await expect.poll(() => context.pages().length).toBe(5);

    let pages: Page[] = context.pages();

    let minPrice: number = Infinity;
    let chocolateName: string | null = "";

    for (let i = 1; i < pages.length; i++) {

        let priceText = await pages[i]
            .locator('p.price').textContent();

        let price = Number(priceText?.replace('₹', '').trim());

        if (price < minPrice) {

            minPrice = price;

            chocolateName = await pages[i]
                .getByRole('heading').textContent();
        }
    }

    console.log(chocolateName + " has lowest price: " + minPrice);
});