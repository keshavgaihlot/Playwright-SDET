const {test, expect} = require('@playwright/test')

test('Soft assertions',async({page})=>{
    await page.goto('https://www.demoblaze.com/')

    //Hard assertions - isme error ho toh pura code fail ho jata hai terminate ho jata hai
    // await expect(page).toHaveTitle('STORE');
    // await expect(page).toHaveURL('https://www.demoblaze.com/');
    // await expect(page.locator('#nava')).toBeVisible();

    //Soft assertions - isme jisme error hai woh terminate hota hai baki pass hote hai test
    await expect.soft(page).toHaveTitle('STORE123'); //STORE sahi hai pr example ke liye glt lekha
    await expect.soft(page).toHaveURL('https://www.demoblaze.com/');
    await expect.soft(page.locator('#nava')).toBeVisible();

})