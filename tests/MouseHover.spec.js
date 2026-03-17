const {test, expect} = require('@playwright/test')
test('Mouse hover test', async ({ page }) => {
  await page.goto("https://vinothqaacademy.com/mouse-event/")

  const Desktops = await page.locator("//div[@class='collapse navbar-collapse pull-right']//a[contains(text(),'Free Complete QA Video Courses')]")
  const macbook = await page.locator("//div[@class='collapse navbar-collapse pull-right']//a[normalize-space()='Cucumber BDD Framework']")

  //mouse hover action
    await Desktops.hover()
    await macbook.click()

    await page.waitForTimeout(5000)
})
