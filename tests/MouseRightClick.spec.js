const { test, expect } = require('@playwright/test')

test('Mouse right click test', async ({ page })=>{

    await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html')

   const buttom= await page.locator("//span[@class='context-menu-one btn btn-neutral']")

   //right click
   await buttom.click({button:'right'})
   //await buttom.click({button:'left'})

   await page.waitForTimeout(5000);
})