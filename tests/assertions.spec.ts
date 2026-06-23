/**
 * assertion means expect() which offers direct methods to assert things
 * assertion methods which return promises, allow timeout property in method definition
 * assertion methods which dont return promises, dont even wait till default timeout, if it fails, it fails immediately, no timeout property is allowed
 * there are 2 types of assertion - hard and soft
 * hard assertion->if fails-> fails the test case -> terminate execution->expect()
 * soft assertion->if fails-> fails the test case -> but continues execution till the end ->expect.soft()
 * for negative assertions -> expect().not.assertionmethod()
 * expect is captured in reports also
 * 
 */

import { expect, test } from "@playwright/test";
//import { exec } from 'node:child_process';
test('assertions test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    //toContinue() does not return promise hence timeout is not allowed and will not wait for default timeout also if fails
    expect(page.url()).toContain('register');
    //expect(100).toBe(200);//no wait
    //expect(page.url()).toContain('account/register11111'); //no wait

    let header = page.getByRole('heading', { name: 'Register Account' });
    //to check visibility
    await expect(header).toBeVisible();
    //soft assertion
    await expect.soft(header).toHaveText('Register Account1111');//text

    console.log('hello automation......');

    await expect.soft(page.locator('aside#column-right a')).toHaveCount(20);

    await page.locator('#input-firstname').fill('Naveen Automation');
    await expect(page.locator('#input-firstname')).toHaveValue('Naveen Automation');//value attribute

    await page.goto('https://naveenautomationlabs.com/opencart/ui/data-testid-page.html');

    await expect(page.getByTestId('country-select').locator('option')).toHaveCount(6);//get the count of locators

    await page.getByTestId('country-select').selectOption('India');
    await expect(page.getByTestId('country-select')).toHaveValue('in');//value attribute

});

test('element state test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/elementstate.html');
    await expect(page.locator('#register-btn')).toBeDisabled({ timeout: 10000 });//to check disable state

    await expect(page.locator('#firstname')).toBeEmpty();//to check text field is empty or clear
    await expect(page.locator('#email')).toBeEmpty();

    await expect(page.locator('#firstname')).toBeEditable();
    await expect(page.locator('#email')).toBeEditable();

    await expect(page.locator('#username')).not.toBeEditable();

    await page.locator('#agree').check();//to check the checkbox
    await expect(page.locator('#agree')).toBeChecked();// to check if its checked

    await expect(page.locator('#register-btn')).toBeEnabled();

    await page.locator('#agree').uncheck();//to uncheck
    await expect(page.locator('#register-btn')).toBeDisabled();
    
});

test('basic assertions test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    //to check header is visible
    await expect(page.getByRole('heading',{name:'Register Account'})).toBeVisible();
    await expect(page.getByRole('heading',{name:'Register Account'})).toHaveText('Register Account');
    await expect(page.getByRole('textbox',{name:'First Name'})).toBeEmpty();
    await expect(page.getByRole('textbox',{name:'Last Name'})).toBeEditable();
    
    await expect(page.getByRole('checkbox')).toBeChecked({checked:false});
    //or 
    await expect(page.getByRole('checkbox')).not.toBeChecked();
    await page.getByRole('checkbox').check();
    await expect(page.getByRole('checkbox')).toBeChecked();

     
    
});