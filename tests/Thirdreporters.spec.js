const { test,expect } = require('@playwright/test')

//third part reporters - Allure, Monocart, Tesults, ReportPortal, Currents, Serenity/JS
//1step)install kro terminal mai = npm i -D @playwright/test allure-playwright
//2)install allure commandline = npm install -g allure-commandline --save-dev or sudo npm install -g allure-commandline --save-dev
//3)config mai = reporter: ['allure-playwright',{outputFolder: 'my-allure-results'}],
//4)terminal mai = allure generate my-allure-results -o allure-report --clean
//5)open allure report = allure open allure-report

test('Test1', async ({page}) => {
     await page.goto('https://www.demoblaze.com/')
     await expect(page).toHaveTitle('STORE')
})

test('Test3', async ({page}) => {
     await page.goto('https://demo.nopcommerce.com/')
     await expect(page).toHaveTitle('nopCommerce demo store. Home page title')
})