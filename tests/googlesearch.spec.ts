/**
 * search on google then select from suggestion list
 */
import {test} from '@playwright/test';
test('google search test',async({page})=>{
    await page.goto('https://www.google.com');
    await page.getByRole('combobox', { name: 'Search' }).fill('Naveen Automation Labs');
     await page.waitForTimeout(2000);
    await page.locator('.wM6W7d span').filter({hasText:'github'}).click();
    await page.pause();
});

test('amazon search test',async({page})=>{
    await page.goto('https://www.amazon.com');
    await page.getByRole('searchbox', { name: 'Search Amazon' }).fill('Macbook pro');
     await page.waitForTimeout(2000);
    await page.locator('.s-suggestion span').filter({hasText:'16 inch'}).click();
    await page.pause();
});

test('flipkart search test',async({page})=>{
    await page.goto('https://www.flipkart.com');
    await page.locator('span[role="button"]').click();
    await page.getByRole('textbox',{name:'Search for Products, Brands and More'}).fill('Macbook pro');
   //await page.pause();
    await page.locator('li.Swx5kP div[class*=VDtK0l]').filter({hasText:'16 inch'}).click();
    await page.pause();
});