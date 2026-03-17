const { test, expect } = require('@playwright/test');

test('Date Picker' , async ({ page })=> {
    await page.goto('https://testautomationpractice.blogspot.com/')

  //  await page.fill('#datepicker', '12/25/2023') //directly input date in text box

    //date picker
    const year ='2027'
    const month ='March'
    const date ='20'

    await page.click('#datepicker') //open date picker

    while(true){
          const currentYear = await page.locator('.ui-datepicker-year').textContent()
            const currentMonth = await page.locator('.ui-datepicker-month').textContent()

            if(currentYear == year && currentMonth == month)
                {
                    break;
                }

             await page.locator('[title="Next"]').click();//next button
             //await page.locator('[title="Prev"]').click();//prev button previous ke liye

    }
    
    const dates = await page.$$("//a[@class='ui-state-default']") 
    
    //date selection using loop
    // for(const dt of dates)
    // {
    //     if( await dt.textContent() == date)
    //     {
    //         await dt.click();
    //         break;
    //     }
    // }
    
     //date selection without loop
     await page.click(`//a[@class='ui-state-default'][text()='${date}']`)

    await page.waitForTimeout(5000)

})