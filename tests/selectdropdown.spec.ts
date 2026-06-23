/**
 * https://orangehrm.com/contact-sales
 * https://selenium08.blogspot.com/2019/11/dropdown.html
 * if DD is with select tag then we can use selectOption() in 4 ways-  direct,label,value,index
 * if DD is with select tag and multiple attribute then in selectOption() pass multiple values in array
 * if dd is without select tag then simple use click and click
 * to get the selected value use inputValue() 
 * for multiple selection inputValue() does not work
 */

import { test,Page, Locator } from "@playwright/test";

//html tag <select> single selection
test('select dropdown test', async ({ page }) => {
    await page.goto('https://orangehrm.com/contact-sales'); 
    //innertext will give you the list of all values so avoid for default value or go till option 1 and get the innertext
    //let defaultValue=await page.getByRole('combobox',{name:'Country'}).innerText();
    let defaultValue=await page.getByRole('combobox',{name:'Country'}).getAttribute('name');
    console.log("Default value: ",defaultValue);

    await page.getByRole('combobox',{name:'Country'}).selectOption('India');//pass directly
    let selectedValue=await page.getByRole('combobox',{name:'Country'}).inputValue();
    console.log(selectedValue);
    await page.waitForTimeout(1000);
    await page.getByRole('combobox',{name:'Country'}).selectOption({label:'Albania'});//select by visible text
    selectedValue=await page.getByRole('combobox',{name:'Country'}).inputValue();
    console.log(selectedValue);
    await page.waitForTimeout(1000);
    await page.getByRole('combobox',{name:'Country'}).selectOption({value:'Argentina'});//select by value
    selectedValue=await page.getByRole('combobox',{name:'Country'}).inputValue();
    console.log(selectedValue);
    await page.waitForTimeout(1000);
     await page.getByRole('combobox',{name:'Country'}).selectOption({index:10});//select by index
    selectedValue=await page.getByRole('combobox',{name:'Country'}).inputValue();
    console.log(selectedValue);
    await page.waitForTimeout(1000);
    //await page.pause();
    
});

//select tag with multiple attribute, multiple selection
test('select multiple options dropdown test', async ({ page }) => {
    await page.goto('https://selenium08.blogspot.com/2019/11/dropdown.html'); 
    await page.locator('[name="Month"]').selectOption(["January","March","October"]);
    await page.pause();
    
});

//several dropdowns with or without select 
test('multiple dropdown test',async({page})=>{
    await page.goto('https://demoqa.com/select-menu');
    await page.locator('#react-select-2-input').click();
    await page.getByRole('option',{name:'Group 1, option 2'}).click();
    await page.locator('#react-select-3-input').click();
    await page.getByRole('option',{name:'Mrs.'}).click();
    await page.locator('#oldSelectMenu').selectOption('Green');
    //multiselect
    await page.locator('#react-select-4-input').click();
    await page.locator('#react-select-4-option-0').click();
    await page.locator('#react-select-4-option-2').click();
   await page.locator('#cars').selectOption(["Volvo","Audi"]);
    
    await page.pause();
});

//multiselection https://www.htmlelements.com/demos/dropdownlist/multiple-selection/index.htm

//jquery dropdown
test('jquery drop down value test', async ({ page }) => {
    await page.goto('https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/'); 
    await page.locator('#justAnInputBox').click();
    await page.locator('span.comboTreeItemTitle').filter({hasText:'choice 5'}).first().click();
    await page.pause();

});

test('jquery drop down select multiple values using utility test', async ({ page }) => {
    await page.goto('https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/'); 
    await page.locator('#justAnInputBox').click();
    selectChoices(page,["choice 5","choice 6 2 2","choice 4"]);
    //await page.locator('span.comboTreeItemTitle').filter({hasText:'choice 5'}).first().click();
    await page.pause();

});
async function selectChoices(page:Page,choices:string[]):Promise<void>{
    for (let ch of choices){
        await page.locator('span.comboTreeItemTitle').filter({hasText:`${ch}`}).first().click();
    }
    
};

test('jquery drop down select all values test', async ({ page }) => {
    await page.goto('https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/'); 
    await page.locator('#justAnInputBox').click();
    let choiceList:Locator[]=await page.locator('span.comboTreeItemTitle').all();
    for(let i=0;i<=14;i++){
        await choiceList[i].click();
        await page.waitForTimeout(500);
    }
    await page.pause();

});

test('jquery drop down select all values using text test', async ({ page }) => {
    await page.goto('https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/'); 
    await page.locator('#justAnInputBox').click();
    let choiceList:string[]=await page.locator('span.comboTreeItemTitle').allInnerTexts();
     for(let i=0;i<=14;i++){
        //await page.locator('span.comboTreeItemTitle').getByText(choiceList[i]).first().click();
        await page.locator('span.comboTreeItemTitle').filter({hasText:choiceList[i]}).first().click();
        await page.waitForTimeout(500);
    }
    await page.pause();

});

