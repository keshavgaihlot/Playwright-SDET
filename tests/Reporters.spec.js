const { test,expect } = require('@playwright/test')

//this are nuilt-in reporters -
//config.js mai bhi jakar kr skte ho reporter:  html 
//terminal mai esse bhi lekh skte hai (list reporter) = npx playwright test tests/Reporters.spec.js --reporter=list or --reporters list
//type of reporters = list , line(default reporter) , dot ,html ,json ,junit 
//config mai json = reporter: [['json',{ outputFiles: 'results.json' }]], 
//config mai junit = reporter: [['junit',{ outputFiles: 'results.xml' }]], 
//config mai multiple reporters = reporter: [[list],
//                                          [''html],
//                                          ['json',{ outputFiles: 'results.json' }]
//                                          ['junit',{ outputFiles: 'results.xml' }]
//                                           ], 

test('Test1', async ({page}) => {
     await page.goto('https://www.demoblaze.com/')
     await expect(page).toHaveTitle('STORE')
})

test('Test2', async ({page}) => {
     await page.goto('https://demo.opencart.com/')
     await expect(page).toHaveTitle('Your Store')
})

test('Test3', async ({page}) => {
     await page.goto('https://demo.nopcommerce.com/')
     await expect(page).toHaveTitle('nopCommerce demo store. Home page title')
})