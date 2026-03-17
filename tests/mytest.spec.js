//npx playwright codegen -o tests/mytest.spec.js  - test generator
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.google.com/sorry/index?continue=https://www.google.com/search%3Fq%3Ddemoblaze%26oq%3Ddemoblaze%26gs_lcrp%3DEgZjaHJvbWUyBggAEEUYOdIBCDQyNzBqMGoyqAIAsAIB%26sourceid%3Dchrome%26ie%3DUTF-8%26sei%3DcQddaZCxE_Tm4-EPzqGH0Ao&q=EhAkAUkAiPERXxCqQSSTYzvtGPGO9MoGIjDrvT9csOxEwsKutGVBHoR8vS6UoyGEX1elE3Mhs0HD9bL6rl_656ngo4pls7lqT1MyAVJaAUM');
  await page.locator('iframe[name="a-bzrnmiqu4ghd"]').contentFrame().getByRole('checkbox', { name: 'I\'m not a robot' }).click();
  await page.locator('iframe[name="c-bzrnmiqu4ghd"]').contentFrame().locator('[id="2"]').click();
  await page.locator('iframe[name="c-bzrnmiqu4ghd"]').contentFrame().locator('[id="5"]').click();
  await page.locator('iframe[name="c-bzrnmiqu4ghd"]').contentFrame().locator('[id="4"]').click();
  await page.locator('iframe[name="c-bzrnmiqu4ghd"]').contentFrame().getByRole('button', { name: 'Verify' }).click();
  await page.getByRole('link', { name: 'Demo Blaze Demo Blaze https' }).click();
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').click();
  await page.locator('#loginusername').fill('testusername');
  await page.locator('#loginpassword').click();
  await page.locator('#loginpassword').fill('testpassword');
  await page.getByRole('button', { name: 'Log in' }).click();
});