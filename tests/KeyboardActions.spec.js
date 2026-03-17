const {test, expect} = require('@playwright/test')
test('handle inputbox',async({page})=>{
await page.goto('https://gotranscript.com/text-compare')

    //await page.locator('name="text1"').fill('welcome to automation'); //approach1

    await page.type('[name="text1"]', 'welcome to automation') //esse bhi lekh skte hai


    //three method down , up, press

    //ctrl + A 
    await page.keyboard.press('Control+A') //press - multiple key press

    //ctrl + C
    await page.keyboard.press('Control+C')

    //Tab
    await page.keyboard.down('Tab') //single key press
    await page.keyboard.up('Tab')//releasing the key

    //ctrl + V
    await page.keyboard.press('Control+V')

    await page.waitForTimeout(5000);

})