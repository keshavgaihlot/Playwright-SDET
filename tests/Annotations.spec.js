const {test, expect} = require('@playwright/test');

//annotations - skip, only, slow, fixme, fail
//only- yeh wala he hoga
test.only('test1', async ({page})=> { 
   console.log("This is test 1");
})

//skip - yeh wala skip ho jayega
test.skip('test2', async ({page})=> {
   console.log("This is test 2");
})

//conditional skip
test('test3', async ({page , browserName})=> {
   console.log("This is test 3");
   if(browserName === 'chromium'){
      test.skip();
   }
})

//fixme - yeh wala fail hoga but report me fixme show hoga , skip ki tarah he hota hai  , condition bhi use hota hai
test('test4', async ({page})=> {
    test.fixme()
    console.log("This is test 4");
})

//fail 
test('test5', async ({page})=> { 
    test.fail() //expected to fail
   console.log("This is test 5");
   //expect(1).toBe(1); //actual code excution nii hoga 
    expect(1).toBe(2); //actual code excution hoga kyu dono barabar nii hai 
})

//conditional fail
test('test6', async ({page , browserName})=> {
    if(browserName === 'chromium'){ //chromium = true
        test.fail();
    }
})//expected to fail but pass 
//agar isme fire fox karte toh terminal mai pass hota test

//slow - yeh wala test slow chalega , default 30 sec hota hai , isme hum 60 sec kar sakte hai
test('test7', async ({page})=> {
    test.slow();  //*3 -- 1000 = 3x1000 = 3000ms
    await page.goto('https://www.demoblaze.com/');
    console.log("This is test 7");
    //specific test ke liye setTimout use hota hai
    
})



