/**
 * to get the attribute value we have getAttribute() like selenium
 */

import { test } from "@playwright/test";

test('get attribute value test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let placeholder=await page.getByRole('textbox',{name:'First Name'}).getAttribute('placeholder');
    console.log("placeholder :",placeholder);
     let altText=await page.getByRole('img',{name:'naveenopencart'}).getAttribute('alt');
    console.log("Alt text :",altText);

});