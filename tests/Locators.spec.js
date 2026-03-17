//locating elements in playwright - properties, css, xpath

//const {test, expect} = require('@playwright/test');
import { test, expect } from '@playwright/test'

test ('Locators', async ({ page }) => {

   await page.goto('https://www.demoblaze.com/')

   //click on login button - property
    // await page.locator('#login2').click()
    await page.click('id=login2')


    //provide usernmae - css
    //await page.locator('#loginusername').fill('testuser')
     await page.fill('#loginusername', 'testuser')
    //await page.type('#loginusername', 'testuser')


    //provide password - css
     await page.fill("input[id='loginpassword']", 'testpassword')

     //Click on login button - xpath
     await page.click("//button[normalize-space()='Log in']")

     //verify logout link presence - xpath
       //const logoutLink = await page.locator("//a[normalize-space()='Log out']")
       //await expect(logoutLink).toBeVisible()

    

     await page.close()



})