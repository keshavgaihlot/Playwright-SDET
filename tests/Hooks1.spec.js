import { test, expect } from '@playwright/test';

test('Home Page Test', async ({page}) => {
  await page.goto('https://www.demoblaze.com/')

    //login
    await page.locator('#login2').click()
    await page.locator('#loginusername').fill('testusername')
    await page.locator('#loginpassword').fill('testpassword')
    await page.locator("//button[normalize-space()='Log in']").click()

    //Home Page
   const products = await page.$$('.hrefch')
   await expect(products).toHaveLength(9)

    //Logout
    await page.locator('#logout2').click()


}) 

test('Add Product to cart Test', async ({page}) => {
    await page.goto('https://www.demoblaze.com/')

    //login
    await page.locator('#login2').click()
    await page.locator('#loginusername').fill('testusername')
    await page.locator('#loginpassword').fill('testpassword')
    await page.locator("//button[normalize-space()='Log in']").click()


    //Add Product to cart Test
    await page.locator("//a[normalize-space()='Samsung galaxy s6']").click()
    await page.locator("//a[normalize-space()='Add to cart']").click()

    page.on('dialog' , async dialog => { //its is used to handle alert pop up
        expect(dialog.message()).toContain('Product added.')
        await dialog.accept() //it will close the alert
    })

    //Logout
    await page.locator('#logout2').click()


}) 
