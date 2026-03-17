const { test, expect, chromium } = require('@playwright/test');

test('Handle pages/windows ', async () =>{
     
    const browser = await chromium.launch();
    const context = await browser.newContext();

    const page1=await context.newPage() //new page created
    const page2=await context.newPage() //new page created

    const allPages=context.pages()
    console.log("No of Pages created:",allPages.length) 

    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    expect(page1).toHaveTitle("OrangeHRM")

    await page2.goto('https://www.orangehrm.com/')
    expect(page2).toHaveTitle("Human Resources Management Software | HRMS | OrangeHRM")

    await page1.waitForTimeout(5000);

})

//multiple pages

test.only('Handle Multiple pages/windows ', async () =>{
     
    const browser = await chromium.launch();
    const context = await browser.newContext();

    const page1=await context.newPage() //new page created

    const allPages=context.pages()
    console.log("No of Pages created:",allPages.length) 
    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await expect(page1).toHaveTitle("OrangeHRM")
    
    const pagePromise=context.waitForEvent('page')
    await page1.locator("//a[normalize-space()='OrangeHRM, Inc']").click()

    const newPage=await pagePromise;
    await expect(newPage).toHaveTitle('Human Resources Management Software | HRMS | OrangeHRM')

    await page1.waitForTimeout(3000);
    await newPage.waitForTimeout(3000);

})