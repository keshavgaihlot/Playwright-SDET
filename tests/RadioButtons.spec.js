const {test, expect} = require('@playwright/test')
test('handle radio button',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')

   //radio button
   await page.locator("//input[@id='male']").check() //select male radio
   //await page.check("//input[@id='male']")
   await expect(await page.locator("//input[@id='male']")).toBeChecked()
   await expect(await page.locator("//input[@id='male']")).isChecked().toBeTruthy() //return true or false 

   await expect(await page.locator("//input[@id='female']")).isChecked().toBeFalsy() //it is not selected

   await page.waitForTimeout(5000) //pausing code

})