const {test, expect} =require('@playwright/test')

test('Hidden options dropdown',async({page})=>{
     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

     await page.locator("input[placeholder='Username']").fill('Admin');
     await page.locator("input[placeholder='Password']").fill('admin123');
     await page.locator("button[type='submit']").click();

     await page.locator("//span[@class='oxd-text oxd-text--span oxd-main-menu-item--name'][normalize-space()='PIM']").click()

     //click on the dropdown
     await page.locator("//body[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/form[1]/div[1]/div[1]/div[6]/div[1]/div[2]/div[1]/div[1]/div[2]/i[1]").click()

     //waiting for options
     await page.waitForTimeout(3000);

     const options=await page.$$("//div[@role='listbox']//span")

     for(let option of options)//reading options
     {
           const jobTitle=await option.textContent();
           //console.log(jobTitle);   //print all options
            if(jobTitle.includes('QA Engineer'))
            {
                await option.click();
                break;
            }
     }
     await page.waitForTimeout(5000);


})