/**
 * in PW to bring the window in focus, use bringToFront()
 * first we need to create context to maintain multiple pages/windows
 * thats why destructur with browser not with page
 * on click when new page or tab opens it means for that link or button having attribute target=_blank
 * steps are:
 * 1. create context 
 * 2. create new page using context variable
 * 3. use Promise.all([]) and pass promises for context.waitForEvent('page) and click on that link which opens new tab
 * 4. this Promise.all() returns array of result of those promises 
 * 5. now this result window bringtoFornt and do the actiona on child
 * 6. close child window
 * 7. page will always point to main window so bring the focus back to main page
 */

import {BrowserContext, Locator, Page, test} from "@playwright/test"
test('two windows handle test',async({browser})=>{
    let context:BrowserContext=await browser.newContext();
    let page=await context.newPage();
    await page.goto("https://orangehrm.com/");
    //await page.getByRole('link',{name:'About Us'}).click();
    let [childWindow]=await Promise.all([
        context.waitForEvent('page'),
        page.getByRole('link',{name:'About Us'}).click()
    ]);
    await childWindow.waitForLoadState("load");// by default its load only so can skip also
    await childWindow.bringToFront();

    console.log("title of child window title:",await childWindow.title());
    await childWindow.close();
    await page.bringToFront();
    console.log("title of main page :", await page.title());
    await page.pause();
});


test('multiple windows handle test',async({browser})=>{
    let context:BrowserContext=await browser.newContext();
    let page=await context.newPage();
    await page.goto("https://orangehrm.com/");
    //await page.getByRole('link',{name:'About Us'}).click();
   let links:Locator[]=[
        await page.getByRole('link',{name:'About Us'}),
        await page.getByRole('link',{name:'Contact Us'}),
        await page.getByRole('link',{name:'Press Releases'}),
        await page.getByRole('link',{name:'Become a Partner'})
   ];
   let childWindows=[];
   for(let link of links){
    let [childWindow]=await Promise.all([
        context.waitForEvent('page'),
        link.click()
    ]);
    childWindows.push(childWindow);
    }

    for(let child of childWindows){
        await child.waitForLoadState();
        await child.bringToFront();
        console.log("child window title is ",await child.title());
        await child.waitForTimeout(1000);
        await child.close();
    }
    await page.bringToFront();
    console.log("title of main page is ",await page.title());
    await page.pause();
});
