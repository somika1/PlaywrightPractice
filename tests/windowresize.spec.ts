/**
 * no straight forward method is available for maximize the window
 * there are multiple ways to resize or maximise window while launching application
 * 1. page.setViewPortSize({width:400,height:600}) --- inside test()
 * 2. test.use({viewport:{height:500,width:600}}) ---> on top of first test and applicable for all tests
 * 3. in playwright.config.json under use object-> viewport:{height:600,width:400}
 * 
 * if everywhere its written then written inside test will get preference
 * simply maximise the playwright
 *  1. make viewport in playwright config file as null
 * 2. then below that use launchOptions:{args:['--start-maximized]}
 * 3. comment viewport if mentioned inside scripts
 * 
 * maximise and full screen are to fifferent things
 * sometime maximised application does not fit into screen, it looks smaller for that we can use viewport only
 * by default playwright launches in maximise form
 */

import {test} from "@playwright/test";

test.use({viewport:{height:400,width:600}});
test("right or context click test", async({page})=>{
    await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html');
    page.setViewportSize({height:200,width:400});
    await page.getByText('right click me', { exact: true }).first().click({button:'right'});//right click
    await page.getByText('Copy', { exact: true }).first().click();
    await page.pause();
});