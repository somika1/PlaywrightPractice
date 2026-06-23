import { test } from "@playwright/test";

test('fill element with delay test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.getByRole('textbox',{name:'First Name'}).pressSequentially('fill with delay',{delay:1000});

})