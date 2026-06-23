//https://qavbox.github.io/demo/webtable/
/**
 * Locator chaining can be done from parent to child
 * we can use any sequence in methods like page.locator().getByRole().getByText() anything
 * for webtable we can use filter({hasText:''}) to locator a specific text in the table
 */

import { test } from "@playwright/test"

//simple locator chaining 
test('locator chaining test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.locator('form').getByRole('textbox',{name:'First Name'}).fill('James');
    await page.locator('form').getByRole('radio',{name:'Yes'}).click();
    await page.locator('form').getByRole('checkbox').click();
    await page.locator('#column-right').getByRole('link', { name: 'Login' }).click();

    await page.pause();
});

test('webtable checkbox click test',async({page})=>{
    await page.goto('https://qavbox.github.io/demo/webtable/');
    //hasText- partial match, case insensitive
    await page.locator('#table01').locator('tr').filter({hasText:'Selenium'}).getByRole('checkbox').click();
    await page.waitForTimeout(1000);
    await page.locator('#table01').locator('tr').filter({hasText:'function'}).getByRole('button',{name:'Delete'}).click();
    await page.waitForTimeout(1000);
});

test('webtable fetch column value test',async({page})=>{
    await page.goto('https://qavbox.github.io/demo/webtable/');
    //hasText- partial match, case insensitive
    let age=await page.locator('#table02 tr').filter({hasText:'Winters'}).locator('td').nth(3).innerText();
    console.log(age);
    
});
test("webtable fetch column's all values test",async({page})=>{
    await page.goto('https://qavbox.github.io/demo/webtable/');
    //hasText- partial match, case insensitive
    let userData:string[]=await page.locator('#table02 tr').filter({hasText:'Winters'}).locator('td').allInnerTexts();
    console.log(userData);//array form
    console.log("===========");
    for(let data of userData){
        
        console.log(data);//string
    }
    
});

test("webtable row and coulmn count test",async({page})=>{
    await page.goto('https://qavbox.github.io/demo/webtable/');
    let rowCount=await page.locator('#table02 tr').count();
    console.log("row count :",rowCount);
    let totalColCount=await page.locator('#table02 tr td').count();
    console.log("total columns in the table count :",totalColCount);
    //column count using table header
    let colHeaderCount=await page.locator('#table02 th').count();
    console.log("col header count :",colHeaderCount);
    
});

test("webtable cricinfo test",async({page})=>{
     await page.goto('https://www.espncricinfo.com/series/ipl-2026-1510719/gujarat-titans-vs-punjab-kings-46th-match-1529289/full-scorecard');
     let wicketTaker=await page.locator('table').first().locator('tr').filter({hasText:'Marcus Stoinis'}).locator('td').nth(1).locator('span').last().innerText();
     console.log("Wicket taker of Marcus :",wicketTaker);
     let allData=await page.locator('table').first().locator('tr').filter({hasText:'Marcus Stoinis'}).locator('td').allInnerTexts();
    for(let i=2;i<allData.length-1;i++){
        console.log("scorecard of Marcus :", allData[i]);
    }
    
});

test("webtable fetch full data test",async({page})=>{
     await page.goto('https://www.w3schools.com/html/html_tables.asp');
     //it will give data table cell by cell
     let fullData=await page.locator('#customers tr td').allInnerTexts()
     for(let e of fullData){
        console.log(e);
     }
     console.log("============================");
     //it will give data row wise includes header also
     let fullDataRows=await page.locator('#customers tr').allInnerTexts()
     for(let e of fullDataRows){
        console.log(e);
     }
    
    
});

test('webtable all checkbox click', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable.html'); //enter the url
    //till td will exclude header row, till tr will include header row
    let checkBoxes = await page.locator('table tr td').getByRole('checkbox').all();
    for (let e of checkBoxes) {
        await e.click();
        await page.waitForTimeout(500);
    }

    await page.pause();

});





