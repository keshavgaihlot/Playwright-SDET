import {test , expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';

test('test', async ({page}) => {

    //without page object model
//     await page.goto('https://www.demoblaze.com/')
//     await page.locator('#login2').click();
//     await page.locator('#loginusername').fill('testusername');
//     await page.locator('#loginpassword').fill('testpassword');
//     await page.locator("//button[normalize-space()='Log in']").click();

    //with page object model

    //login
    const loginPage = new LoginPage(page);
    await loginPage.gotoLoginPage();
    await loginPage.login('testusername', 'testpassword');
    await page.waitForTimeout(3000);

    //Home
    const home= new HomePage(page);
    await home.addProductToCart('Nexus 6')
    await page.waitForTimeout(3000);
    await home.goToCart();

    //Cart
    const cart = new CartPage(page);
    await page.waitForTimeout(3000);
    const status = await cart.checkProductInCart('Nexus 6');
    expect(status).toBe(true);
 })