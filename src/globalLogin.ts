//storage state is a concept where you store you login details in as json file and then you no need to login for each and every test case, o
//once login is done , you can directly pass the URL of any tab in the app and start testing particular feature
//we can define this utility as IIFE or a normal function then call it in same file
//before running your test cases, simple execute this utility first so it will login and store the session detals in the generated file
// then execute all the test cases.
//if after half hour session is expired then reexecute file again and resume test execution
//or this can be automated in config file also
//the genrate file can be used for any test file using test.use({statorageStae:'<path of file>'})
//SSO login is not supported and other than login no other info being stored in storageState
//when running test cases in trace window (using --ui) then test file does not understand storageState json file

import { Browser, chromium, Page } from "@playwright/test";

(async()=>{
   let browser:Browser= await chromium.launch({channel:'chrome',headless:false,slowMo:2000});
   let page:Page=await browser.newPage();
   await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
   await page.getByRole('textbox',{name:'E-Mail Address'}).fill('james.test@gmail.com');
   await page.getByRole('textbox',{name:'Password'}).fill('James@123');
   await page.getByRole('button',{name:'Login'}).click();
   await page.waitForSelector("img[title='naveenopencart']");

   await page.context().storageState({path:'storageState.json'});
   //await page.pause();
   await browser.close();   

})();