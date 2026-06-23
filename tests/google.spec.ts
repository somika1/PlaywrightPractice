import { test, expect, chromium, Browser, Page } from '@playwright/test';

//without destructuring
test('google test2',async ()=>{
  let browser:Browser=await chromium.launch({channel:'chrome',headless:false});
  let page:Page = await browser.newPage();//create a new page
  await page.goto('https://google.com');
  await page.pause();
  let title:string=await page.title();
  console.log(title);
  await page.pause();
  let url:string=page.url();
  console.log(url);
  await page.pause();
  await browser.close();
})