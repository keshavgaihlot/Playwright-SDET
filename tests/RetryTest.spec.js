import {test , expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';

//agar test fail hua or fir retry hue or pass hue toh kahenge fleky tests
//conif mai retries:1 hoga
//specific test ke liye krna hai tph termianal mai lkho =npx playwright test tests/RetryTest.spec.js --project chromium --headed --retries=1

test('test', async ({page}) => {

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