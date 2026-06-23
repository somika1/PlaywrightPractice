/**
 * PW also has browser navigation methods to go back and fwd and refresh the page
 */

import { test } from "@playwright/test";

test('back and forward simulation test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    console.log(await page.title());
    await page.goto('https://www.google.com');
    console.log(await page.title());
    //to navigate back
    await page.goBack();
    console.log(await page.title());
    //to navigate forward
    await page.goForward();
    console.log(await page.title());
    //to refresh the page
    await page.reload();
    console.log(await page.title());
});