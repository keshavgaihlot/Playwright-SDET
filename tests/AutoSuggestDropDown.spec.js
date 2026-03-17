const {test, expect} =require('@playwright/test')

test('Auto suggest dropdown',async({page})=>{
     await page.goto('https://www.redbus.in/');

     await page.locator('#srcinput').fill('delhi');
     await page.waitForSelector(".listHeader___90a8b7")

     const fromCityOptions=await page.$$(".listHeader___90a8b7")

     for(let option of fromCityOptions)
     {
        const value=await option.textContent()
        console.log(value);
        if(value.includes('Delhi'))
        {
            await option.click()
            break;
        }
     }

     await page.waitForTimeout(3000);

})