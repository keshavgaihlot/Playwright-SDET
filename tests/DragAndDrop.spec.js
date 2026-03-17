const {test, expect} =require('@playwright/test')

test('Handle dropdowns',async({page})=>{
     await page.goto('https://www.zkoss.org/zkdemo/effects/drag_n_drop');

     const forge=await page.locator("//div[@id='qAUYi-cave']")//source
     const dropzone=await page.locator('#fSpCk-body')//target element

     //approach1
     // await forge.hover();
     // await page.mouse.down();

     // await dropzone.hover();
     // await page.mouse.up();

    

     //approach2 direct method
     await forge.dragTo(dropzone)

     await page.waitForTimeout(5000);



})