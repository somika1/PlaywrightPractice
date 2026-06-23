/**
 * PW handles keyboard and mouse actions very easily 
 * locator().hover() is used for hovering
 * keyboard.press() to send keys 
 */

import {test} from "@playwright/test";
import { start } from "node:repl";

test("right or context click test", async({page})=>{
    await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html');
    await page.getByText('right click me', { exact: true }).first().click({button:'right'});//right click
    await page.getByText('Copy', { exact: true }).first().click();
    await page.pause();
});

test("drag and drop test", async({page})=>{
    await page.goto('https://jqueryui.com/resources/demos/droppable/default.html');
    let source=page.locator('#draggable');
    let target=page.locator('#droppable');
    await source.dragTo(target);
    await page.pause();
});

test("drag and drop in the slide bar test", async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/horizontal_slider');
    let slider=page.locator('input[type="range"]');
//    await page.goto('https://practicesoftwaretesting.com/');
//    let slider=page.locator('ngx-slider[class*="ngx-slider animate"]');
    let box=await slider.boundingBox();
    console.log(box);
    //if box has returned some cordinates
    if(box){
        let startX=box.x;
        let targetX=startX+(box.width*0.8);
        let y=box.y+box.height/2;
        //to move the mouse
        await page.mouse.move(startX,y);
        //hold the mouse
        await page.mouse.down();
        //to slide till the target
        await page.mouse.move(targetX,y,{steps:10});
        //to release the mouse
        await page.mouse.up();
    

    }
    await page.pause();
});

test("double click test", async({page})=>{
    await page.goto('https://qa-practice.netlify.app/double-click');
    await page.getByRole('button',{name:'Double click me'}).dblclick();
    await page.pause();
});

test("2 level mouse hover test", async({page})=>{
    await page.goto('https://www.spicejet.com/');
    await page.getByText('Add-ons',{exact:true}).hover();
     await page.getByTestId('test-id-Extra Seat').waitFor({ state: 'visible' });
    await page.getByTestId('test-id-Extra Seat').click();

    
    await page.pause();
});

test("4 level mouse hover test", async({page})=>{
    await page.goto('https://www.bigbasket.com/');
    await page.getByText('Shop by', { exact: true }).nth(1).click(); //l1
    await page.locator('[id="headlessui-menu-items-:R15d956:"]').getByRole('link', { name: 'Beverages' }).waitFor({state:'visible'})
    await page.locator('[id="headlessui-menu-items-:R15d956:"]').getByRole('link', { name: 'Beverages' }).hover();//l2
    await page.locator('[id="headlessui-menu-items-:R15d956:"]').getByRole('link', { name: 'Tea' }).hover();//l3
    await page.locator('[id="headlessui-menu-items-:R15d956:"]').getByRole('link', { name: 'Green Tea' }).click();//l4

    await page.pause();
});

test("press enter key test", async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let search= page.getByRole('textbox',{name:'Search'});
    await search.fill('macbook');
    await search.press('Enter');
    await page.pause();

});

test("fill form using tab key or accessibility test", async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let firstName= page.getByRole('textbox',{name:'First Name'});
    await firstName.fill('TOm');
    await page.keyboard.press('Tab');
    await page.keyboard.type('Test');//last name
    await page.keyboard.press('Tab');
    await page.keyboard.type('tom.test@gmail.com');//gmail
    await page.keyboard.press('Tab');
    await page.keyboard.type('2354678901');//telephone
    await page.keyboard.press('Tab');
    await page.keyboard.type('TOm@1234');//password
    await page.keyboard.press('Tab');
    await page.keyboard.type('TOm@1234');//password confirm
    await page.keyboard.press('Tab');
    await page.keyboard.press('ArrowRight');//for left or right use only ArrowRight
    await page.keyboard.press('Tab');//pointing to privacy policy
    await page.keyboard.press('Tab');//checkbox
    await page.keyboard.press('Space');//to select the checkbox
    await page.keyboard.press('Enter');
    await page.pause();


});

test("copy paste key test", async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let firstName=page.getByRole('textbox',{name:'First Name'});
    await firstName.fill('James');
    await firstName.press('ControlOrMeta+A');
    await firstName.press('ControlOrMeta+C');
    //await page.waitForTimeout(2000);
    await page.keyboard.press('Tab');
    await page.keyboard.press('ControlOrMeta+V');
    await page.waitForTimeout(2000);
    //to clear the field using keyboard
    await firstName.press('ControlOrMeta+A');
    await firstName.press('Backspace');
    await page.waitForTimeout(2000);
    //to do the hard refresh 
    await page.keyboard.press('ControlOrMeta+Shift+R');
    await page.waitForTimeout(2000);

    //to open link in new tab(control+click)
    await page.getByRole('link',{name:'Forgotten Password',exact:true}).click({modifiers:['ControlOrMeta']});
    await page.pause();

});

