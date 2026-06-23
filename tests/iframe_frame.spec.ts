
/**
 * frame and iframe are 2 different html tags
 * frame has parent html tag as frameset 
 * frame is used to make divisions on html web page
 * iframe is like embeding a different html page in the current html, it has no parent tag, it has its own html dom
 * page.frameLocator() - to reach the frame
 * page.frames()- to get all frames
 * .name()- to get name of frame
 * .url()- to get url of frame
 * frame().name()- to get name of only frame
 * frame().url()- to get name of only frame
 */

import { test, expect, chromium, Browser, Page, FrameLocator, Frame } from '@playwright/test';
//fill the complete form
test('iframe element test', async ({ page }) => {
  await page.goto('https://www.formsite.com/templates/registration-form-templates/vehicle-registration-form/');
  await page.getByTitle('Vehicle-Registration-Forms-and-Examples').click();
  //making a frame variable
  let frameLocator:FrameLocator= page.frameLocator('#frame-one748593425');
  await frameLocator.getByLabel('Proposal title').fill('title');
  await frameLocator.getByLabel('Location').fill('Bengaluru');
  await frameLocator.getByRole('textbox',{name:'Proposed date'}).fill('12/03/2026');
  let description=`this page is for iframe testing.
  And this is a test description!!`
  await frameLocator.getByRole('textbox',{name:'Description'}).fill(description);
  await frameLocator.getByRole('textbox',{name:'First Name'}).fill('James');
  await frameLocator.getByRole('textbox',{name:'Last Name'}).fill('Test');
  await frameLocator.getByRole('textbox',{name:'Street Address '}).fill('test street');
  await frameLocator.getByRole('textbox',{name:'City'}).fill('Bengaluru');
  await frameLocator.getByRole('combobox',{name:'State'}).selectOption('Indiana');
  await frameLocator.getByRole('textbox',{name:'Zip Code '}).fill('10001');
  await frameLocator.getByRole('textbox',{name:'Phone Number '}).fill('2025550185');
  await frameLocator.getByRole('textbox',{name:'Email Address'}).fill('James.test@gmail.com');
  //await frameLocator.getByRole('button',{name:'Submit'}).click();
  let header=await page.getByRole('heading',{name:'Vehicle Registration Form',level:3}).innerText();
  console.log(header);
  await page.pause();
  
});
//multiple frames
//https://www.londonfreelance.org/courses/frames/index.html
test('frame test', async ({ page }) => {
  await page.goto('https://www.londonfreelance.org/courses/frames/index.html');
  let header=await page.frameLocator('[name="main"]').getByRole('heading',{name:'Title bar ',level:2}).innerText();
  console.log(header);
  
  let contentHeader=await page.frameLocator('[name="content"]').getByRole('heading',{level:1}).innerText();
  console.log(contentHeader);
  let footer=await page.frameLocator('[name="bot"]').getByRole('heading',{name:'Footer ',level:2}).innerText();
  console.log(footer);

  await page.pause();
  
});

test('total number of frames test', async ({ page }) => {
  await page.goto('https://www.londonfreelance.org/courses/frames/index.html');
  //1 way is to search in dom with //frame or //iframe - it will give total numbers
  //2 way is to locate the frame with locator then use all()
  let totalFrame=await page.locator('//frame').all();
  console.log('Total frame using locator',totalFrame.length);
  
  //3.using frames()
  //page.frames().length --> will give the count
  let frameCount:Frame[]=page.frames();
  console.log("Frame count using frames() ",frameCount.length);
 //now get the name and url of each frame
 for(let fr of frameCount){
  let frameName=fr.name();
  let frameURL=fr.url();
  console.log("frame name :",frameName,"frame URL ",frameURL);

 }
 //to get the name and url of one frame
 /**
  * this frame() can either return frame or null if frame does not exist hence optional chaining operator is coming?
  * optional chaining operator means Safely continue if value exists.
  * to resolve this either we can use if(frame) {perform action on frame}
  * or use ! i.e. not null assertion, it means guaranteed frame is not null page.frame()!.name() meaning forcing TS to trust you
  * if frame is null with ? then execution safely stops and result is undefined, wont crash
  * if frame is null with ! then code will crash and result will be runtime error -Cannot read properties of null
  * ? is not recommended because when frame is null it will simply give undefined, hard to debug 
  */
let oneFrameName=page.frame('main')?.name();
let oneFrameUrl=page.frame('main')?.url();
//better approach
oneFrameName=page.frame('main')!.name();
oneFrameUrl=page.frame('main')!.url();
console.log("one frame name: ",oneFrameName,oneFrameUrl);


});
//nested frames
// https://www.dezlearn.com/nested-iframes-example/

test('nested frame test', async ({ page }) => {
  await page.goto('https://www.dezlearn.com/nested-iframes-example/');
  let parentFrame:FrameLocator= page.frameLocator('#parent_iframe');
  await parentFrame.getByRole('button',{name:'Click Here'}).click();
  let msg=await parentFrame.locator('#processing').innerText();
  console.log("frame 1:",msg);
  let childFrame=parentFrame.frameLocator('#iframe1');
  await childFrame.getByRole('button',{name:'Click Here'}).click();
  msg=await childFrame.locator('#processing').innerText();
  console.log("frame 2:",msg);
  await page.pause();
  
});