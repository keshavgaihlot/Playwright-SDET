const{test, expect} = require('@playwright/test')
test('Alert with OK', async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')

    //enabling alert handling //also called dialog window handler
    page.on('dialog', async(dialog)=>{
        expect(dialog.type()).toContain('alert')
        expect(dialog.message()).toContain('I am an alert box!')
        await dialog.accept() //clicking OK button and close dialog
    })

    await page.click('//button[@id=\'alertBtn\']')
    await page.waitForTimeout(5000)
}) 

//Confirmation dialog alert with OK and Cancel button
test.skip('Confirmation dialog alert with OK and Cancel button', async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')

    //enabling alert handling //also called dialog window handler
    page.on('dialog', async(dialog)=>{
        expect(dialog.type()).toContain('confirm')
        expect(dialog.message()).toContain('Press a button!')
        await dialog.accept() //clicking OK button and close dialog
        //await dialog.dismiss() //clicking Cancel button and close dialog
    })

    await page.click('//button[@id=\'confirmBtn\']')

    await expect(page.locator("//p[@id='demo']")).toHaveText('You pressed OK!')
    await page.waitForTimeout(5000)
})

//Prompt dialog alert with text/input box, OK and Cancel button
test.skip('Prompt dialog alert with text input box, OK and Cancel button', async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')

    //enabling alert handling //also called dialog window handler
    page.on('dialog', async(dialog)=>{
        expect(dialog.type()).toContain('prompt')
        expect(dialog.message()).toContain('Hello Harry Potter! How are you today?')
        expect(dialog.defaultValue()).toContain('Harry Potter')

        await dialog.accept('john') //clicking OK button and close dialog
        //await dialog.dismiss() //clicking Cancel button and close dialog
    })

    await page.click("//button[@id='promptBtn']")

    await expect(page.locator("//p[@id='demo']")).toHaveText('Hello john! How are you today?')

    await page.waitForTimeout(5000)
})
