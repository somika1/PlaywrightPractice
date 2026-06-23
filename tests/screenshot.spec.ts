/**
 * there are 2 ways to take screen shot
 * 1. config file  2. inside test() --> page.screenshot()
 * in config file under use object screenshot:'on'
 * this on mean it will take screenshot for each test but other options are there
 * best practice is screenshot:'only-on-failure' which will take screenshot for failure test case only
 * if define inside test() then it can be taken anytime 
 * we can take screenshot of just an element also
 * we can take a clip  also by giving the cordinates
 * we can define the type also like jpg or png, png is recommended
 * we can define quality(HD quality) but this is not applicable for png, it will give error
 * but this will not attach in report, explicitly we hav eto attach using test.info().attach()
 * to attach logs with report -> tesInfo().attach()
 * 
 */

import {test} from "@playwright/test";

test('screenshot test',async({page},testInfo)=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    //get only the visible part of screen
    await page.screenshot({path:'register.png'});
    //to get the full screen 
    await page.screenshot({path:'registerFull.png',fullPage:true});
    //to get the screenshot of an element
    await page.getByAltText('naveenopencart').screenshot({path:'logo.png'});
    //with other properties
    await page.screenshot({
        path:'register.png',
        type:"jpeg",
        quality:80,
        fullPage:true,
        omitBackground:true,//hides default white background and provides the trasperancy
        clip:{x:0,y:0,height:500,width:500},

    });

    //attach the screenshot in report, store screenshot in variable
    let screenshot=await page.screenshot();// if we dont give any path it will capture in buffer memory till execution cpmpletes
    await test.info().attach('register page',{
        body:screenshot,
        contentType:'image/png'
    })

    //to attach custom logs also or any kind of other info to report
    //it will atch to report under attachment section
    await testInfo.attach('register-log',{
        body:'user:tom,cart:3,total proce:3000',
        contentType:'text/plain'
    })
});