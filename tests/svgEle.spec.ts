/**
 * svg-Scalable Vector Graphics : Unlike raster images (like JPG or PNG), SVG images do not lose quality or become pixelated when resized, zoomed, or scaled, making them ideal for logos and icons
 * mostly they are in <svg> <g> tags
 * can be located using css but not with xpath
 * for xpath use //*[local-name()='svg'] or //*[local-name()='g']to locate
 */

import {Locator, test} from "@playwright/test"
test('svg element flipkart search icon test',async({page})=>{
    await page.goto('https://www.flipkart.com');
    await page.getByRole('textbox',{name:'Search for Products, Brands and More'}).fill('Macbook pro');
    //await page.waitForTimeout(1000);
    await page.getByRole('button',{name:'Search for Products, Brands and More'}).locator('svg[fill="none"]').click();
    await page.waitForTimeout(1000);
});

test('svg element graph test',async({page})=>{
    await page.goto('https://petdiseasealerts.org/forecast-map#/%22');
    await page.waitForTimeout(5000);
    //css: svg#map-svg g#regions g.region   or g.region
    //xpath : //*[local-name()="svg" and @id="map-svg"]//*[local-name()="g" and @id="regions"]//*[local-name()="g" and @class="region"]
    //or //*[local-name()="g" and @class="region"]
    let stateList:Locator[]=await page.frameLocator('[id*="map-instance"]').locator('g.region').all();
    console.log(stateList.length);
    for(let st of stateList){
        //now mover hover on each state graph
        //1. hover()
        //st.hover();
        //because graph has no fix shape hover() will not work properly hence 
        //PW offers boundingBox() which will create a box for each graph and returns object with x, y, height,width
        //once we get the center point of the graph hover becomes simple and perfect
        let box=await st.boundingBox();
        let centerX=box!.x+box!.width/2;
        let centerY=box!.y+box!.height/2;
        await page.mouse.move(centerX,centerY);
        let stateName=await st.getAttribute('id');
        console.log(stateName);
        await page.waitForTimeout(500);
    }
});

//icici example
test('icici graph test',async({page})=>{
    await page.goto('https://www.iciciprulife.com/insurance-guide/financial-planning-tools-calculators/power-compounding-calculator.html');
    let dots:Locator[]= await page.locator('g.highcharts-markers .highcharts-point').all();
    for (let dot of dots){
        await dot.hover();
        let box=await dot.boundingBox();
        let centerX=box!.x+box!.width/2;
        let centerY=box!.y+box!.height/2;
        await page.mouse.move(centerX,centerY);
        //await dot.hover();
         
        let  tooltiptext=await page.locator('g[class*="highcharts-label highcharts-tooltip highcharts-color-undefined"]').locator('text').textContent();
        console.log("Tooltip text is ", tooltiptext?.trim());
        await page.waitForTimeout(500);
        
    }
        
    //await page.waitForTimeout(5000); 
    await page.pause();
});