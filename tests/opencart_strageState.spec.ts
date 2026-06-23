import { test, expect, chromium, Browser, Page } from '@playwright/test';

test.use({storageState:'storageState.json'});

test('Open cart home page test', async ({ page }) => {
  await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/account');
  await page.getByRole('heading',{name:'My Account'}).isVisible();
  await page.waitForTimeout(4000);
  
});

test('Open cart cart page test', async ({ page }) => {
  await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=checkout/cart');
  //await page.getByRole()
  await page.waitForTimeout(4000);
  
});