import { expect, test } from "@playwright/test";

test('single selection in webtable with pagination test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');
    //let user=page.locator('#dataTable tr').filter({hasText:'john_doe'}).first().locator('input')
    
    
    while(true){
        let isUserPresent=await page.getByRole('cell',{name:'somika'}).first().isVisible();
        if(isUserPresent){
        //if user found on 1st page
        await page.locator('#dataTable tr').filter({hasText:'somika'}).first().locator('input').check();
        break;
        }
    else{
        //if not present on 1st page then pagination logic
        let nextButton=page.getByRole('button',{name:'›'});
        let isDisabled=await nextButton.isDisabled();
        if(isDisabled)
        {
            console.log("Name not found pagination is over");
            break;
        }
        await nextButton.click();
        await page.waitForTimeout(500);
        
    }
}
await page.pause();
   
});



test('select all in webtable with pagination test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');
    
    
    while(true){
        let userList=await page.locator('#dataTable tr').filter({hasText:'somika'}).locator('input[type="checkbox"]').all();
        if(userList.length>0){
            for(let user of userList){
            await user.check();
            await page.waitForTimeout(500);
            }
        }
        let nextButton=page.getByRole('button',{name:'›'});
        let isDisabled=await nextButton.isDisabled();
        if(isDisabled)
        {
            console.log("Name not found, pagination is over");
            break;
        }
        await nextButton.click();
        //await page.waitForTimeout(3000);
        
        
    }
});
test('get the count and page of name appreared in webtable pagination test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');
    
    let page_no=1;
    while(true){
        let count=0;
        let userList=await page.locator('#dataTable tr').filter({hasText:'john_doe'}).locator('input[type="checkbox"]').all();
        if(userList.length>0){
            for(let user of userList){
            await user.check();
            await page.waitForTimeout(500);
            count++;
            }
            console.log(`name appeared on page no: ${page_no} with count: ${count} times`);
        }
        let nextButton=page.getByRole('button',{name:'›'});
        let isDisabled=await nextButton.isDisabled();
        if(isDisabled)
        {
            console.log("Name not found, pagination is over");
            break;
        }
        await nextButton.click();
        page_no++;
        
    }
});

test('adding new user at last page test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');
    //user1
    await page.getByRole('textbox',{name:'Username'}).fill('Tony_123');
    await page.getByRole('textbox',{name:'Email'}).fill('tony@gmail.com');
    await page.getByRole('textbox',{name:'Company'}).fill('IBM');
    await page.getByRole('textbox',{name:'City'}).fill('Bengaluru');
    await page.getByRole('button',{name:'+ Add Row'}).click();
    await page.waitForTimeout(2000);
    //user2
    // await page.getByRole('textbox',{name:'Username'}).fill('James');
    // await page.getByRole('textbox',{name:'Email'}).fill('James@gmail.com');
    // await page.getByRole('textbox',{name:'Company'}).fill('Google');
    // await page.getByRole('textbox',{name:'City'}).fill('Bengaluru');
    // await page.getByRole('button',{name:'+ Add Row'}).click();
    
    while(true){
        let isNewUserPresent=await page.locator('#dataTable tr').filter({hasText:'Tony_123'}).isVisible();
        if(isNewUserPresent){
            let page_no=await page.getByRole('button',{name:'11'}).innerText();
            console.log(`user found in page no ${page_no}`);
            break;
        }
        let nextButton=page.getByRole('button',{name:'›'});
        let isDisabled=await nextButton.isDisabled();
        if(isDisabled){
            console.log('name not found, pagination is over');
            break;
        }
        await nextButton.click();
        

    }
});


/**
 * 1. take list of all item
 * 2. iterate and take one element store it 
 * 3. comapre it with expected one
 * 4. matches then break else click on next
 * */

// test('selecting item from particular segment test',async({page})=>{
//     await page.goto('https://www.noon.com/uae-en/');
//     let expectedItem='Garnier Skinactive Micellar Cleansing Water, with Salicylic Acid, For Acne Prone Skin 400ml';
//     let recommended=await page.getByRole('heading',{name:'Recommended for you', level:2}).isVisible();
//     let itemList=await page.locator('div.ProductDetailsSection-module-scss-module__Y6u1Qq__wrapper').getByRole('heading').all();
//     if(recommended){
//        for(let item of itemList)
//        {
//         let itemName =await item.innerText();
//         if(itemName===expectedItem){
//             await item.click();
//             console.log("item found ",itemName);
//             break;
//         }
//         await page.locator('svg[class="ProductCarouselDesktopVirtualized-module-scss-module__1fe3XW__carouselButtonSvg"]').nth(2).click();
//        }
//     }
    
//     await page.pause();
// });

//practice question
//collect all tools fomr page
//compare if any of them matches the expected if yes break if no click on next

test('toolshop pagination test',async({page})=>{
    await page.goto('https://practicesoftwaretesting.com/');
    let expectedTool='philipines';
    outerLoop:  
    while(true){
        let tools=await page.locator('div.col-md-9 a.card').all();
        console.log("tools on this page",tools.length);
        
        for(let tool of tools){
            let actualTool=(await tool.getByRole('heading',{level:5}).innerText()).trim();
            console.log("actual tool is", actualTool);
            if(actualTool.toLowerCase()===expectedTool.toLowerCase()){
                await tool.click();
                console.log(expectedTool," found!");
                await page.waitForTimeout(2000);
                break outerLoop;
             }
            }
        let nextButton=page.getByRole('button',{name:'Next'});
        let parentLi=page.locator('//a[@data-test="pagination-next"]/parent::li');
        let disabledAttribute=await parentLi.getAttribute('class');
        
        //let isDisabled=await page.locator('ul.pagination').locator('li').nth(6).isDisabled();
        if(disabledAttribute?.includes('disabled')){
            console.log(expectedTool,"tool not found, pagination is over");
            break;
        }
        await nextButton.click();
        await page.locator('div.col-md-9 a.card').first().waitFor();
    }
   
});
