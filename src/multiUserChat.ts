import { Browser, chromium,Page } from "@playwright/test";

(async()=>{
    //first define which browser to launch
    let browser:Browser=await chromium.launch({channel:'chrome',headless:false});
    //create context
    let contxt1=await browser.newContext();
    let contxt2=await browser.newContext();
    let contxt3=await browser.newContext();
    //for each context create a new page
    let page1:Page=await contxt1.newPage();
    let page2:Page=await contxt2.newPage();
    let page3:Page=await contxt3.newPage();

    //open url with each page
    await page1.goto('http://localhost:3000/');
    await page2.goto('http://localhost:3000/');
    await page3.goto('http://localhost:3000/');
    // enter name 1
    await page1.locator('[data-testid="username-input"]').fill('Naveen');
    await page1.locator('[data-testid="join-btn"]').click();
    //enter name 2
    await page2.locator('[data-testid="username-input"]').fill('Somika');
    await page2.locator('[data-testid="join-btn"]').click();   
    
    //enter name 3
    await page3.locator('[data-testid="username-input"]').fill('Sahil');
    await page3.locator('[data-testid="join-btn"]').click();   
    
    //enter msg for user1
    await page1.locator('[data-testid="message-input"]').fill('Hi, how are u??');
    await page1.locator('[data-testid="send-btn"]').click();

    //enter msg for user2
    await page2.locator('[data-testid="message-input"]').fill('I am good, how are u??');
    await page2.locator('[data-testid="send-btn"]').click();

     //enter msg for user3
    await page3.locator('[data-testid="message-input"]').fill('hey lets learn PW together');
    await page3.locator('[data-testid="send-btn"]').click();


})();