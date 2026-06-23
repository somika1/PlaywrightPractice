import { test } from "@playwright/test";

test('highlight element test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.getByRole('textbox',{name:'First Name'}).highlight();
    await page.getByRole('textbox',{name:'First Name'}).fill('James');
    await page.getByRole('textbox',{name:'* Password', exact:true}).highlight();
    await page.getByRole('radio',{name:'No'}).highlight();
    await page.pause();
})