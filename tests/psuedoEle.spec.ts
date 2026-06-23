/**
 * psuedo elements are those written with :: in dom for e.g, * for mandatory field
 * to locate such elements we need javascript
 */

import test from "@playwright/test";

test('psuedo element test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let content=await page.evaluate(()=>{
        return window.getComputedStyle(document.querySelector('[for="input-firstname"]')!,'::before').
        getPropertyValue('content');
    });
    console.log(content);
     let color=await page.evaluate(()=>{
        return window.getComputedStyle(document.querySelector('[for="input-firstname"]')!,'::before').
        getPropertyValue('color');
    });
    console.log(color);

    //custom js code
   let title= await page.evaluate(()=>{
        alert('hi this is alert');
        return document.title;
       // console.log(document.URL);
    });
    console.log(title);
    

    //getByRole('textbox',{name:'First Name'})
    await page.pause();
});