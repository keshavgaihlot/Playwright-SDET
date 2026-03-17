const {test, expect} = require('@playwright/test')
test('handle inputbox',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')

//input box - first name field
//await expect(await page.locator('#name')).toBeVisible()
await expect(await page.locator("//input[@id='name']")).toBeEmpty()
await expect(await page.locator("//input[@id='name']")).toBeEditable()
await expect(await page.locator("//input[@id='name']")).toBeEnabled()


//await page.locator("//input[@id='name']").fill("john")
page.fill("//input[@id='name']",'john')

await page.waitForTimeout(5000) //pausing code
})