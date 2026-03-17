const {test, expect} = require('@playwright/test')

test('Handle checkboxes',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')

    //single chechbox
    await page.locator("//input[@id='monday']").check()
    //await page.check("//input[@id='monday']")
 
    expect(await page.locator("//input[@id='monday']")).toBeChecked()
    expect(await page.locator("//input[@id='monday']").isChecked()).toBeTruthy()
    expect(await page.locator("//input[@id='sunday']").isChecked()).toBeFalsy()

    //multiple checkboxes
    const checkboxesLocators =[
        "//input[@id='monday']",
        "//input[@id='sunday']",
        "//input[@id='saturday']"
    ];

    for(const locator of checkboxesLocators) //select multiple checkboxes
    {
        await page.locator(locator).check()
    }

     await page.waitForTimeout(5000)

     for(const locator of checkboxesLocators) //unselect multiple checkboxes which are alerady selected
    {
        if(await page.locator(locator).isChecked()) //check kr rahe hai select hai li nii agr hai toh uncheck kr do
        {
        await page.locator(locator).uncheck()
        }
    }


    await page.waitForTimeout(5000)
})