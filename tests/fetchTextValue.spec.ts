/**
 * when we inout value in any textfield and we want to retrive use inputValue()
 * it works on value attributes in html tag specially for radio button
 */
import { test } from "@playwright/test";

test('fetch text value test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.getByRole('textbox',{name:'First Name'}).fill('James');
    let nameEntered:string=await page.getByRole('textbox',{name:'First Name'}).inputValue();
    console.log("nameEntered",nameEntered);
    await page.getByRole('textbox',{name:'* Password',exact:true}).fill('James@123');
    let password:string=await page.getByRole('textbox',{name:'* Password',exact:true}).inputValue();
    console.log("Password:" ,password);
    //if we dont pass any input
    //await page.getByRole('textbox',{name:'* Password Confirm',exact:true}).fill('James@123');
    let passwordConfirm:string=await page.getByRole('textbox',{name:'* Password Confirm',exact:true}).inputValue();
    console.log("passwordConfirm:",passwordConfirm);
    let yesRadio:string=await page.getByRole('radio',{name:'Yes'}).inputValue();
    console.log("yesRadio:",yesRadio);//1 value attribute
    let noRadio:string=await page.getByRole('radio',{name:'No'}).inputValue();
    console.log("noRadio:",noRadio);
    let checkbox=await page.getByRole('checkbox').inputValue();
    console.log("checkbox:",checkbox);
    await page.pause();


});