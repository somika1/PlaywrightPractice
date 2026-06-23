import {expect, Locator, Page, test} from "@playwright/test";
import fs from "fs";

test('texbox test',async({page})=>{
    await page.goto('https://demoqa.com/text-box');// this timeout will override navigationTimeout if not then timeout
    await page.getByRole('textbox',{name:'Full Name'}).fill('Tom');
    await page.getByPlaceholder('name@example.com').fill('Tom@gmail.com');
    await page.getByRole('textbox',{name:'Current Address'}).fill('whitefield, bengaluru');
    await page.locator('#permanentAddress').fill('whitefield, bengaluru');
    await page.getByRole('button',{name:'Submit'}).click();
    await page.locator('.col-md-12').waitFor({state:'visible'});
    await expect(page.locator('p#name')).toContainText('Tom');
    await expect(page.locator('p#email')).toContainText('Tom@gmail.com');
    await expect(page.locator('p#currentAddress')).toContainText('whitefield, bengaluru');
    await expect(page.locator('p#permanentAddress')).toContainText('whitefield, bengaluru');
    //tohaveText will match exact text and toContainText will match partial text
});

test('checkbox handling test',async({page})=>{
    await page.goto('https://demoqa.com/checkbox');
    await page.locator('//span[@title="Home"]/preceding-sibling::span[contains(@class,"rc-tree-switcher_close")]').click();
    await page.locator('//span[@title="Desktop"]/preceding-sibling::span[contains(@class,"rc-tree-switcher_close")]').click();
    await page.locator('//span[@title="Documents"]/preceding-sibling::span[contains(@class,"rc-tree-switcher_close")]').click();
    await page.locator('//span[@title="WorkSpace"]/preceding-sibling::span[contains(@class,"rc-tree-switcher_close")]').click();
    await page.locator('//span[@title="Office"]/preceding-sibling::span[contains(@class,"rc-tree-switcher_close")]').click();
    await page.locator('//span[@title="Downloads"]/preceding-sibling::span[contains(@class,"rc-tree-switcher_close")]').click();
    await page.locator('//span[@title="Downloads"]/preceding-sibling::span[contains(@role,"checkbox")]').check();
    await page.locator('#result').waitFor({state:'visible'});
    await expect(page.locator('#result')).toHaveText('You have selected :downloadswordFileexcelFile');
    await page.pause();


});

test('radio button test',async({page})=>{
    await page.goto('https://demoqa.com/radio-button');
    await page.getByRole('radio',{name:'Yes'}).click();
    await page.locator('.mt-3').waitFor({state:'visible'});
    await expect(page.locator('.mt-3')).toHaveText('You have selected Yes');
    await expect(page.getByRole('radio',{name:'No'})).toBeDisabled();
    await expect(page.getByRole('radio',{name:'Impressive'})).toBeEnabled();
    await page.pause();


});

test('webtable handling test',async({page})=>{
    await page.goto('https://demoqa.com/webtables');
    let tableRowCount=await page.locator('.-striped tbody tr').count;
    console.log("row count is :", tableRowCount);
   //find the age of alden
   let tableCol=page.locator('.-striped tbody tr').filter({hasText:'Alden'}).locator('td');
   let age=await tableCol.nth(2).innerText();
   console.log("age of person: ",age);
   let userData=await tableCol.allInnerTexts();
   for (let data of userData){
    console.log("complete data :", data);
   }
   
   //edit the age and get the updated age
   await tableCol.locator('span[title="Edit"]').click();
   await page.getByRole('textbox',{name:'Salary'}).waitFor({state:'visible'});
   await page.getByRole('textbox',{name:'Salary'}).clear();
   await page.getByRole('textbox',{name:'Salary'}).fill('15000');
   await page.getByRole('button',{name:'Submit'}).click();
  let updatedSal=await tableCol.nth(4).innerText();
  console.log("updated salary :",updatedSal);
    expect(updatedSal).toMatch('15000');

    //add new names
    await page.getByRole('button',{name:'Add'}).click();
    await page.getByRole('textbox',{name:'First Name'}).waitFor({state:'visible'});
    await page.getByRole('textbox',{name:'First Name'}).fill('Tom');
    await page.getByRole('textbox',{name:'Last Name'}).fill('jerry');
    await page.getByPlaceholder('name@example.com').fill('tom@gmail.com');
    await page.getByRole('textbox',{name:'Age'}).fill('21');
    await page.getByRole('textbox',{name:'Salary'}).fill('15000');
    await page.getByRole('textbox',{name:'Department'}).fill('Marketing');
    await page.getByRole('button',{name:'Submit'}).click();
    await expect(page.locator('.-striped tbody tr')).toHaveCount(4);
    tableRowCount=await page.locator('.-striped tbody tr').count;
    console.log("row count after adding row is :", tableRowCount);
    
   await expect(page.locator('.-striped tbody tr').filter({hasText:'Tom'})).toBeVisible(); 


});

test( 'button click test',async({page})=>{
    await page.goto('https://demoqa.com/buttons');
    await page.getByRole('button',{name:'Double Click Me'}).dblclick();
    await page.locator('#doubleClickMessage').waitFor();
    await expect(page.locator('#doubleClickMessage')).toBeVisible();
    await page.getByRole('button',{name:'Right Click Me'}).click({button:'right'});
    await page.locator('#rightClickMessage').waitFor();
    await expect(page.locator('#rightClickMessage')).toBeVisible();
    await page.getByRole('button',{name:'Click Me',exact:true}).click();
    await page.locator('#dynamicClickMessage').waitFor();
    await expect(page.locator('#dynamicClickMessage')).toBeVisible();

    await page.pause();
   
});

test( 'links click test',async({browser})=>{
    let contxt=await browser.newContext();
    let page:Page=await contxt.newPage();
    await page.goto('https://demoqa.com/links');
    //single link link which will open new tab
    let[childwindow]=await Promise.all([
        contxt.waitForEvent('page'),
        page.getByRole('link',{name:'Home',exact:true}).click()
    ]);
    await childwindow.waitForLoadState();
     await childwindow.bringToFront();
     expect(childwindow.url()).toEqual("https://demoqa.com/");
     await childwindow.close();
     await page.bringToFront();

     //clicking on multiple links to open new tabs
    let links:Locator[]=[
         page.getByRole('link',{name:'Home',exact:true}),
         page.locator('#dynamicLink')
    ]
    let childWindows=[];
    for(let link of links){
        let [childWin]=await Promise.all([
            contxt.waitForEvent('page'),
            link.click()
        ]);
        childWindows.push(childWin);
        // await childWin.waitForLoadState();
        // await childWin.bringToFront();
        // await childWin.close();
    }
    
    for(let window of childWindows){
        await window.waitForLoadState();
        await window.bringToFront();
        await window.close();
        
    }
    await page.close();
    

     
    //await page.locator('#dynamicLink').click();
    
    await page.pause();
   
});

test( 'upload and download test',async({page})=>{
    await page.goto('https://demoqa.com/upload-download');
    let [download]=await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('button',{name:'Download'}).click()
    ]);
    let fileName=download.suggestedFilename();
    console.log("filename is ",fileName);
    expect(await download.failure()).toBeNull();
    let path=await download.path();
    console.log("path of file is", path);
    await download.saveAs('./downloads/'+download.suggestedFilename());
    path=await download.path();
    console.log("Later path of file is", path);
    //using file system library from nodejs
    let fileExist=fs.existsSync('./downloads/'+download.suggestedFilename());
    expect(fileExist).toBeTruthy();
    console.log("file exists");
    //to check the size of file
   let filesize=fs.statSync('./downloads/'+download.suggestedFilename()).size;
   console.log("file size is ", filesize);
   expect(filesize).toBeGreaterThan(0);
    //await page.pause();

    //upload the file
    //for input type=file
    await page.getByRole('button',{name:'Choose file'}).setInputFiles('/Users/somika/Documents/PlaywrightSession/PW_Practice/downloads/sampleFile.jpeg');
    await page.pause();
   
});

test( 'wait sync test',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');
    await page.locator('#start button').click();
    await expect(page.locator('#loading')).toBeHidden({timeout:10000});
    
   await expect(page.getByRole('heading',{name:'Hello World!',level:4})).toBeVisible();

    await page.pause();
   
});

test( 'dynamic elements state test',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/dynamic_controls');
    await page.getByRole('button',{name:'Remove'}).click();
    //soft assertion
    await expect.soft(page.locator('#message')).toHaveText("It's gone!",{timeout:10000});
    let textbox=page.locator('#input-example input');
    await expect.soft(textbox).toBeDisabled();
    await page.getByRole('button',{name:'Enable'}).click()
    await expect(textbox).toBeEnabled({timeout:10000});
    await textbox.fill('testing');

   
});

test( 'date picker test',async({page})=>{
    await page.goto('https://demoqa.com/date-picker');
    await page.locator('#datePickerMonthYearInput').click();
    let expectedDate='August 2027';
    let currentDate=await page.locator('.react-datepicker__header  h2').innerText();
    while(true){
        if(expectedDate===currentDate){
            await page.locator('.react-datepicker__day').getByText('15',{exact:true}).click();
            break;
        }
        await page.getByRole('button',{name:'Next Month'}).click();
        currentDate=await page.locator('.react-datepicker__header  h2').innerText();
    }
    await page.pause();
    
});

test( 'date picker using utility function test',async({page})=>{
    await page.goto('https://demoqa.com/date-picker');
    
    selectDate(page,'15','August',2027);
    
    await page.pause();
    
});
async function selectDate(page:Page,day:string,month:string,year:number){
    await page.locator('#datePickerMonthYearInput').click();
    let expectedDate=`${month} ${year}`;
    let currentDate=await page.locator('.react-datepicker__header  h2').innerText();
    while(true){
        if(expectedDate===currentDate){
            await page.locator('.react-datepicker__day').getByText(day,{exact:true}).click();
            break;
        }
        await page.getByRole('button',{name:'Next Month'}).click();
        currentDate=await page.locator('.react-datepicker__header  h2').innerText();
    }
}

test( 'svg element line charts test',async({page})=>{
    await page.goto('https://www.highcharts.com/demo/highcharts/line-chart');
    await page.locator('text="Reject all"').waitFor({state:'visible'});
    await page.locator('text="Reject all"').click({ timeout: 5000 });
    let chartsList=await page.frameLocator('#demo').locator('g.highcharts-markers').all();
    console.log("Total number of lines on the graph is ", chartsList.length);
    let count=1;
    for(let i=0;i<chartsList.length;i++){
        //let dots=await chartsList[i].locator('.highcharts-point').all();
        let dots=await page.frameLocator('#demo').locator('g.highcharts-markers').nth(i).locator('.highcharts-point').all();
        console.log("dots length ",dots.length);
        for(let dot of dots){
            await dot.hover();
            
            let box=await dot.boundingBox();
            let x=box!.x+box!.width/2;
            let y=box!.y+box!.height/2;
            await page.mouse.move(x,y);
            let  tooltiptext=await page.frameLocator('#demo').locator('g.highcharts-tooltip text').textContent();
            console.log(count, "Tooltip text is ", tooltiptext?.trim());
            count++;
            await page.waitForTimeout(1000);
        }
        console.log("-------------------------------");
    }
    
    await page.pause();
    
});

//not working
test( 'svg element pie chart test',async({page})=>{
    await page.goto('https://www.highcharts.com/demo/highcharts/pie-chart');
    await page.locator('text="Reject all"').waitFor({state:'visible'});
    await page.locator('text="Reject all"').click({ timeout: 5000 });
     let chartPoints=await page.frameLocator('#demo').locator('g.highcharts-series path.highcharts-point').all();
        console.log("total slice in pie chart ",chartPoints.length);
        let count=1;
        for(let slice of chartPoints){
            await slice.hover();
            
            let box=await slice.boundingBox();
            let x=box!.x+box!.width/2;
            let y=box!.y+box!.height/2;
            await page.mouse.move(x,y);
            
            
            await page.waitForTimeout(1000);
        }
        let  tooltiptext=await page.frameLocator('#demo').locator('.highcharts-label text').allTextContents();
            
        for(let text of tooltiptext){
                console.log(count, "Tooltip text is ", text.trim());
                count++;
            }
        console.log("-------------------------------");
    
    
    await page.pause();
    
});

test( 'webtable pagination test',async({page})=>{
    await page.goto('https://datatables.net/examples/data_sources/ajax.html');
    await page.waitForTimeout(2000);
    await page.locator('#example tbody tr').last().waitFor({state:'visible'});
    
    let pageNo=1;
    
    while(true){
        let isUserPresent= await page.locator('#example tbody tr').filter({hasText:'Somika'}).isVisible();
        if(isUserPresent){
            console.log("user found on page no ", pageNo);
            let expectedUserData=await page.locator('#example tbody tr').filter({hasText:'Somika'}).locator('td').all();
            for(let expData of expectedUserData){
                
                console.log(await expData.innerText());
                
            }
            break;
        }
        let nextBtn=page.getByRole('link',{name:'Next'});
        if(await nextBtn.isDisabled()){
            console.log("pagination is over, user not found");
            break;
        
        }
        await nextBtn.click();
        pageNo++;
        await page.locator('#example tbody tr').last().waitFor({state:'visible'});
    }
});
    
    

test( 'validate order of column data test',async({page})=>{
    await page.goto('https://datatables.net/examples/data_sources/ajax.html');
    await page.waitForTimeout(2000);
    await page.locator('#example tbody tr').last().waitFor({state:'visible'});
    await page.getByRole('columnheader',{name:'Salary'}).first().click();
     await page.waitForTimeout(2000);
    let salaryCells=await page.locator('#example tbody tr td:nth-child(6)').allInnerTexts();
    let salaryNumber:number[]=[];
    for(let sal of salaryCells){
        let salary=Number(sal.replace('$','').replace(',',''));
        console.log(salary);
        salaryNumber.push(salary);
    }
    //here we are copying values of saratyNumber array to expectedSalaries array in sorted form
    let expectedSalaries:number[]=[...salaryNumber].sort((a,b)=>a-b);
    //we cannot do like this, because sort will mutate the original aaray
    //let expectedSalaries=salaryNumber.sort((a,b)=>a-b);
    expect(salaryNumber).toEqual(expectedSalaries);
});
  
test('Validate carousel moves to next slide', async ({ page }) => {

  await page.goto('https://automationexercise.com');

  const imageBefore = await page
  .locator('.carousel-inner .item.active img').first()
  .getAttribute('src');
    console.log("imageBefore",imageBefore);
    await page.waitForTimeout(2000);
  await page.locator('.right.control-carousel i').click();
    await page.waitForTimeout(2000);
  const imageAfter = await page
    .locator('.carousel-inner .item.active img').first()
    .getAttribute('src');
    console.log("imageAfter",imageAfter);
  expect(imageAfter).not.toBe(imageBefore);
});

test('search for product test', async ({ page }) => {

await page.goto('https://automationexercise.com',{timeout:30000});
let isProductPresent=await page.locator('.product-image-wrapper .productinfo p').filter({hasText:'Sleeveless Dress'}).isVisible();
if(isProductPresent){
    await page.locator('//div[contains(@class,"productinfo")]/p[text()="Sleeveless Dress"]/following-sibling::a').click();
}
await expect(page.getByRole('heading',{name:'Added!',level:4})).toBeVisible();
await page.getByRole('button',{name: 'Continue Shopping'}).click();

let allProducts=await page.locator('.product-image-wrapper .productinfo p').all();
for(let pro of allProducts){
    let product=await pro.innerText();
    console.log(product);
    if(product==='Men Tshirt'){
        console.log("product found");
        await page.locator(`//div[contains(@class,"productinfo")]/p[text()="${product}"]/following-sibling::a`).first().click();
        expect(page.getByRole('heading',{name:'Added!',level:4})).toBeVisible();
    await page.getByRole('button',{name: 'Continue Shopping'}).click();
    break;
    }
}
await page.pause();

 
});


test('iframe handling', async ({ page }) => {

  await page.goto('https://the-internet.herokuapp.com/iframe');
  await page.locator('.tox-notification__dismiss').click();
  let frame=page.frameLocator('#mce_0_ifr');
  await frame.locator('#tinymce p').clear();
  await frame.locator



});
