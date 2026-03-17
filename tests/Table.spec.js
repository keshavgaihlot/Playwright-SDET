const{test, expect} = require('@playwright/test')
test('Handling table', async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')

    const table = await page.locator('#productTable')

    //1)total no of rows and coloums
    const coloums= await table.locator('thead tr th')
    console.log('No of coloums:', await coloums.count())
    expect(await coloums.count()).toBe(4)

    const rows = await table.locator('tbody tr')
    console.log('No of rows:', await rows.count())
    expect(await rows.count()).toBe(5)

    //2)select checkbox for product 4 (specific row)
    // const machedRow = rows.filter({
    //     has: page.locator('td'),
    //     hasText: 'Smartwatch'
    // })
    //  await machedRow.locator("(//input[@type='checkbox'])[11]").check()

     //3)select multiple products by re-usable function multiple product select kr skte ho
    //  await selectProduct(rows, page, 'Smartphone')
    //  await selectProduct(rows, page, 'Laptop')
    //  await selectProduct(rows, page, 'Tablet')
     
    //4)print all product details using loop
    // for(let i=0; i< await rows.count(); i++)
    //     {
    //     const row = await rows.nth(i);
    //     const tds= await row.locator('td');


    //     for(let j=0; j< await tds.count()-1; j++)  //-1 kyuki last coloumn checkbox hai
    //     {
    //         console.log(await tds.nth(j).textContent())
    //     }
    // }

    //5)read data from all the pages in the table
    const pages = await page.locator('.pagination li a')
    console.log('No of pages:', await pages.count())

    for(let p=0; p< await pages.count(); p++)
    {
        if(p>0)
        {
            await pages.nth(p).click()
        }

         for(let i=0; i< await rows.count(); i++)
        {
        const row = await rows.nth(i);
        const tds= await row.locator('td');


        for(let j=0; j< await tds.count()-1; j++)  //-1 kyuki last coloumn checkbox hai
        {
            console.log(await tds.nth(j).textContent())
        }
      }
        await page.waitForTimeout(3000);

    }  


     
     await page.waitForTimeout(5000);
})

async function selectProduct(rows, page, name)
{
  const machedRow = rows.filter({
        has: page.locator('td'),
        hasText: name
    })
     await machedRow.locator('input').check()
}