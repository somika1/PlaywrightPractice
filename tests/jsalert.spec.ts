/**
 * there are 3 types of alerts in JS 1. alert, 2. confirm, 3.prompt
 * if js alerts are not handled explicitly then PW automatically handles all 3
 * before test script start add listeners for these alerts either with page.on() or page.once()
 * with page.once() it will handle only once but with page.on() it will keep running at the background and handle everytime popup components
 */
import test from "@playwright/test";

test('js alert test',async({page})=>{

    //1. simple alert --> just accept it
    // page.on('dialog',async(popup)=>{
    //     if(popup.type()==='alert'){
    //     console.log(popup.message());
    //     popup.accept();
    //     }
    // });
    // //2. confirm alert --> just accept it
    // page.on('dialog',async(popup)=>{
    //     if(popup.type()==='confirm'){
    //     console.log(popup.message());
    //     popup.accept();
    //     //popup.dismiss();
    //     }
    // });
    //  //3. prompt alert --> just accept it
    // page.on('dialog',async(popup)=>{
    //     if(popup.type()==='prompt'){
    //     console.log(popup.message());
    //     popup.accept("this is prompt");//enter value in prompt
    //     //popup.dismiss();
    //     }
    // });


    //all in one
    // page.on('dialog',async(popup)=>{
    //     await popup.accept();
    // });

    //with if else 
    page.on('dialog',async(popup)=>{
        if(popup.type()==='alert' || popup.type()==='confirm'){
            popup.accept();
        }else if(popup.type()==='prompt'){
            popup.accept("this is prompt");
        }
        console.log(popup.message());
    });

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    await page.getByRole('button',{name:'Click for JS Alert'}).click();
    await page.waitForTimeout(1000);
    await page.getByRole('button',{name:'Click for JS Confirm'}).click();
    await page.waitForTimeout(1000);
    await page.getByRole('button',{name:'Click for JS Prompt'}).click();
    await page.waitForTimeout(1000);

    await page.getByRole('button',{name:'Click for JS Alert'}).click();
    await page.waitForTimeout(1000);
    await page.getByRole('button',{name:'Click for JS Confirm'}).click();
    await page.waitForTimeout(1000);
    await page.getByRole('button',{name:'Click for JS Prompt'}).click();
    await page.waitForTimeout(1000);

    await page.getByRole('button',{name:'Click for JS Alert'}).click();
    await page.waitForTimeout(1000);
    await page.getByRole('button',{name:'Click for JS Confirm'}).click();
    await page.waitForTimeout(1000);
    await page.getByRole('button',{name:'Click for JS Prompt'}).click();
    await page.waitForTimeout(1000);
    
});