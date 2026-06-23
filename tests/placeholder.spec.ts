//mostly for textbox, dev uses placeholder attributes which hold unique value
//PW has direct method for this getByPlceholder()
//exact property can work here as well
//placeholder is there in accessibility tab also hence supported in getBy family

import { test } from "@playwright/test";

test('placeholder test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.getByPlaceholder('First Name').fill('James');
    await page.getByPlaceholder('Password',{exact:true}).fill('James@123');
    await page.getByPlaceholder('Password Confirm').fill('James@123');
    await page.pause();


})