import { test, expect} from '@playwright/test';

test('Test', async ({ page }) => {

    await page.goto('https://www.demoblaze.com/');

    await page.getByRole('link', { name: 'Log in' }).click();

    await page.locator('#loginusername').fill('testusername');

    await page.locator('#loginpassword').fill('testpassword');

    await page.getByRole('button', { name: 'Log in' }).click();

    await expect(page.locator('#logout2')).toBeVisible();
})

//terminal mai lekho npx playwight show-trace