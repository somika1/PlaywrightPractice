import test from "@playwright/test";

/**
 * if more than 2 elements are found with same locator then we can use first(), second() or nth(<index>) starting from 0 to locate the element
 */
test('Register page test',async ({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    await page.getByRole('link',{name:'Register'}).click();
    //for heading we can also use level property 1 for <h1>
    await page.getByRole('heading',{name:'Register Account',level :1}).isVisible();
    await page.getByRole('textbox',{name:'First Name'}).highlight();
    await page.pause();
    await page.getByRole('textbox',{name:'First Name'}).fill('James');
    await page.getByRole('textbox',{name:'Last Name'}).fill('automation');
    await page.getByRole('textbox',{name:'E-Mail'}).fill('James.automation@gmail.com');
    await page.getByRole('textbox',{name:'Telephone'}).fill('9654738123');
    //exact property can be used with any role
    await page.getByRole('textbox', {name:'* Password',exact:true}).first().fill('James@123');
    await page.getByRole('textbox', { name: '* Password Confirm',exact:true}).fill('James@123');
    await page.getByRole('radio',{name:'Yes'}).click();
    //getByRole is not good for checkbox if name property is not there
    await page.getByRole('checkbox').click();
    await page .getByRole('button',{name:'Continue'}).click();
    await page.getByRole('heading',{name:'Your Account Has Been Created!',level:1}).isVisible();
    await page.pause();
});

test('radio test',async({page})=>{
    await page.goto('https://testing.qaautomationlabs.com/radio-button.php');
    await page.getByRole('radio',{name:'Male'}).first().click();
    await page.getByRole('radio',{name:'Under 18'}).click();
    await page.pause();
});

//if name property is there for checkbox then 

test('checkbox test',async({page})=>{
    await page.goto('https://testing.qaautomationlabs.com/checkbox.php');
    await page.getByRole('checkbox',{name:' Check me!'}).click();
    await page.waitForTimeout(3000);
  
});

//for textarea field also we can use name and use backtick if needed next line or para
test('text area test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=42'); //enter the url
    let address = `101, NFC
    new colony,
    south bangalore,
    near petrol pump,
    bangalore, 898989`;

    await page.getByRole('textbox', { name: 'Textarea' }).fill(address);

    await page.pause();

});

//getBylabel
//locate form inputs using associated lables
//good for form based elements
test('getbylabel test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.getByLabel('First Name',{exact:true}).fill('James');
    await page.getByLabel('Last Name').fill('test');
    await page.getByLabel('Yes').click();
    //not applicable for checkbox if does not have label or name
    await page.pause();
});

//mostly good for headers because of text
//partial match, case insensitive

test('getbytext test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.getByText('register account').highlight();
    await page.waitForTimeout(1000);
    await page.getByText('First Name').highlight();
     await page.waitForTimeout(1000);
    //partial match
    await page.getByText('If you already have an account').highlight();
     await page.waitForTimeout(1000);
});


