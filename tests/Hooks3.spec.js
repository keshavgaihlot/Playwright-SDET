import { test, expect } from '@playwright/test';

//Hooks - beforeEach and afterEach and beforeAll and afterAll
//beforeAll - it will execute only once before all tests
let page;

test.beforeAll(async ({browser}) => {
    page= await browser.newPage();

   await page.goto('https://www.demoblaze.com/')

    //login
    await page.locator('#login2').click()
    await page.locator('#loginusername').fill('testusername')
    await page.locator('#loginpassword').fill('testpassword')
    await page.locator("//button[normalize-space()='Log in']").click()
})

//afterAll - it will execute after all tests
test.afterAll(async () => { //kch bhi nii lekhna pdta hai async() isme
     //Logout
    await page.locator('#logout2').click()


})

test('Home Page Test', async () => {

    //Home Page
   const products = await page.$$('.hrefch')
   await expect(products).toHaveLength(9)

}) 

test('Add Product to cart Test', async () => {

    //Add Product to cart Test
    await page.locator("//a[normalize-space()='Samsung galaxy s6']").click()
    await page.locator("//a[normalize-space()='Add to cart']").click()

    page.on('dialog' , async dialog => { //its is used to handle alert pop up
        expect(dialog.message()).toContain('Product added.')
        await dialog.accept() //it will close the alert
    })
}) 

//beforeach and aftereach hooks are used to avoid code duplication 
// login or logout code baar baar likhne se bachne ke liye

//beforeall and afterall hooks are used when we have to execute some code only once before all tests and after all tests respectively.
//ek baar he login or logout chalega beforeall and afterall me