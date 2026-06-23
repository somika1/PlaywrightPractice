/**
 * all()-returns locator array
 * allInnerText() - retruns string array, gives innerText of all elements found by given locator
 * allTextContent() - similar to innerText but includes hidden text, extra space etc
 * count() - gives count of all elements found by given locator
 * 
 */
import {Locator, test} from '@playwright/test';

//to get all links of the page having href attributes using css
test('get multiple elements test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let allLinks:Locator[]=await page.locator('a[href]').all();
    console.log(allLinks.length);
    for(let e of allLinks){
       let href= await e.getAttribute('href');
       console.log("href :",href);
       let linkName=await e.innerText();
       console.log("link name: ",linkName);
    }
});

//to get innertext in one line using xpath
test('allInnerText test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let allLinkText:string[]=await page.locator('//a[@href]').allInnerTexts();
    //let allLinkText:string[]=await page.locator('//a[@href]').allTextContent();
    console.log(allLinkText.length);
    for(let e of allLinkText){
       console.log("link text :",e);
    }
});

//to get the count in one line
test('count test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let allLinkCount:number=await page.locator('//a[@href]').count();
    console.log(allLinkCount);
});

//to get all images loaded at page
test('get all images test',async({page})=>{
    await page.goto('https://www.flipkart.com');
    //getbyrole may skip some of the links if accessibility is missing for any of the links but xpath /css will get all
    let allImg:Locator[]=await page.getByRole('img').all();
    console.log(allImg.length);
    for(let e of allImg){
        let src=await e.getAttribute('src');
        let alt=await e.getAttribute('alt');
        console.log("image src :", src,"text :",alt);
    }
});

//to iterate the links and stop when given is found and click

test('iterate links and click test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let allLinks=await page.locator('.list-group-item').all();
    console.log(allLinks.length);
    for (let e of allLinks){
        let linkText=await e.innerText();
        console.log(linkText);
        if(linkText==='Transactions'){
            await e.click();
            await page.waitForTimeout(2000);
            break;
        }
       
    }
});

test('iterate links and click using allinnertext test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let allLinks=await page.locator('.list-group-item').allInnerTexts();
    console.log(allLinks.length);
    for (let e of allLinks){
        console.log(e);
        if(e==='Transactions'){
            await page.getByText(e).click();
            await page.waitForTimeout(2000);
            break;
        }
       
    }
});