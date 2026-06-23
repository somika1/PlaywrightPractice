/**
 * first take the current month and year 
 * then compare with expected month year and based on that click on next or prev in calender
 */

import {test} from "@playwright/test";

test("calendar handling test", async({page})=>{
    await page.goto('https://seleniumpractise.blogspot.com/2016/08/how-to-handle-calendar-in-selenium.html');
    await page.locator('#datepicker').click();
    let currentMonth=await page.locator('.ui-datepicker-month').innerText();
    let currentYear=await page.locator('.ui-datepicker-year').innerText();
    let currentMonthYear=`${currentMonth.trim()} ${currentYear.trim()}`;
    console.log("current month and year is ",currentMonthYear);
    let expectedMonthYear="April 2025";
    let expectedDate=new Date(expectedMonthYear);
    while(true){
        let currentDate=new Date(currentMonthYear);
        if(currentMonthYear===expectedMonthYear){//date instances we cannot compare with === because both are different object so either use dateObj.getTime()
            await page.getByRole('link',{name:'21',exact:true}).click();
            break;
        }else if(currentDate < expectedDate){
            await page.getByTitle('Next').click();
            await page.waitForTimeout(1000);
        }else{
             await page.getByTitle('Prev').click();
             await page.waitForTimeout(1000);
        }
           
        currentMonth=await page.locator('.ui-datepicker-month').innerText();
        currentYear=await page.locator('.ui-datepicker-year').innerText();
        currentMonthYear=`${currentMonth.trim()} ${currentYear.trim()}`;
    
    }
    await page.pause();
    
});