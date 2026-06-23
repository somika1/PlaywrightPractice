import { test } from "@playwright/test";
/**
 * xpath is slower than css and never recommended in PW 
 * to get the text of element we have 2 methods textContent() and innerText()
 * textContent() takes eberything present in text like white space, hidden text,extra lines 
 * whereas innerText() only consider taking the actual text removes unnecessary stuff hence recommended
 * 
 
 */

test('xpath locator test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.locator('//input[@id="input-firstname"]').fill('James');
    let header=await page.locator('//h1[text()="Register Account"]').textContent();
    console.log(header);
    let belowHeader=await page.locator('//p[text()="If you already have an account with us, please login at the "]').innerText();
    console.log(belowHeader);
    await page.pause();
});

/**CSS: cascaded style sheet
 * id attribute is reoresented by # e.g. #firstName or input#firstName
 * class attribute is represented by . e.g. .form-control or input.form-control ---> not recommended
 * CSS does not support to locate with text, standard css psuedo classes are developed by w3c
 * in css, to show parent child relationship we use space e.g. table tr
 * PW has developed some psuedo classes which are supported by CSS, and can be located by codegen
 * 1. has-text("value") - similar to contains, partial match, case insensitive
 * 2. text-is("value") - looks for exact match, case sensitive
 * 3. old style(earlier used) locator('text=value') , case insensitive
 * 4. text("") - matches element with partial text, case insensitive
 * 5. nth-match(htmltag,index) - select the indexed element
 * 6. visible - 'htmltag:visible'
 */

test('css locator test',async({page})=>{
     await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
     //with id
     await page.locator('input#input-firstname').fill('James');
     await page.locator('#input-lastname').fill('test');

    // with any other attribute
    await page.locator('input[placeholder="E-Mail"]').fill('james.test@gmail.com');
    //with multiple atributes
    await page.locator('input[placeholder="Telephone"][name="telephone"]').fill('679043');
    //case insensitive
    let header=await page.locator('h1:has-text("register account")').innerText();
    console.log(header);
    //exact match
    let exactHeader=await page.locator('h1:text-is("Register Account")').innerText();
    console.log(exactHeader);
    //old style text=
    let textHeader= await page.locator('text=register account').innerText();
    console.log(textHeader);
    //using text()
    let personalDetails=await page.locator("legend:text('Your Personal Details')").innerText();
    console.log(personalDetails);
    //locating password field with nth-match
    await page.locator(':nth-match(input,9)').fill('James@123');

    
});