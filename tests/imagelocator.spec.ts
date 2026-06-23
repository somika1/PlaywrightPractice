/**
 * for <img> we mostly have alt attribute which has some unique name 
 * this alt value can be used to locate image simply
 * alt is there in accessibity tab hence supported by getBy family
 * if alt is not there then simply use getByRole('img') where img is the role or xpath/css
 */

import { test } from "@playwright/test";

test('image locator using alt test',async({page})=>{
   await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
   await page.getByAltText('naveenopencart').click();
   //name is taken from accessibility tab
   //await page.getByRole('img',{name:'naveenopencart'}).click();
   //we have one more option i.e. title attribute
   await page.getByTitle('naveenopencart').click();
   await page.waitForTimeout(3000);
});

test('image locator using getbyrole test',async({page})=>{
   await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    //name is taken from accessibility tab
   await page.getByRole('img',{name:'naveenopencart'}).click();
   await page.waitForTimeout(3000);
});

test('image locator using getbytitle test',async({page})=>{
   await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
   //title attribute 
   await page.getByTitle('naveenopencart').click();
   await page.waitForTimeout(3000);
});