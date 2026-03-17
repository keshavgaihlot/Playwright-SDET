const {test, expect}=require('@playwright/test')

test('AssertionsTest', async ({page})=>{
      //open app url
     await page.goto('https://www.nopcommerce.com/en/register?returnUrl=%2Fen%3Fsrsltid%3DAfmBOooS6Fy29p2q2Er58xGWmK1dVEeOuZegf-zuvfD2cXD_uZ5i9IIa')
    
     //1)expect(page).toHaveURL
     await expect(page).toHaveURL('https://www.nopcommerce.com/en/register?returnUrl=%2Fen%3Fsrsltid%3DAfmBOooS6Fy29p2q2Er58xGWmK1dVEeOuZegf-zuvfD2cXD_uZ5i9IIa')
      
     //Title
     await expect(page).toHaveTitle('Register - nopCommerce')

     //Visible
     //const logoElement= await page.locator('desktop-logo')
     //await expect(logoElement).toBeVisible()

     //Enable
     //const searchStoreBox= await page.locator('#small-searchterms')
     //await expect(searchStoreBox).toBeEnabled()

     //Radio button
     //const maleRadioButton = await page.locator('#gender-male')
     //await maleRadioButton.click() -select radio button
     //await expect(maleRadioButton).toBeChecked()

     //check box
     const newsletterCheckbox=await page.locator("label[for='Newsletter']")
     await expect(newsletterCheckbox).toBeChecked()

     //Attribute -type,id
     const regButton = await page.locator('#register-button')
     await expect(regButton).toHaveAttribute('type','submit')

     //Text -purii value lekho 
     await expect(await page.locator('.page-title h1')).toHaveText('Register')

     //Context text -partial value dedo bus
     await expect(await page.locator('.page-title h1')).toContainText('Reg')

     //Value -inputbox mai lgta hai
     const emailInput=await page.locator('#Email')
     await emailInput.fill('test@demo.com')
     await expect(emailInput).toHaveValue('test@demo.com')

     //tohavecount - use in dropdown
     const options= await page.locator('#Details_CompanyIndustryId option')
     await expect(options).toHaveCount(6) 

})