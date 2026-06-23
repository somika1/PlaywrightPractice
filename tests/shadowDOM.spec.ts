/**
 * Shadow DOM is a browser feature used to create: isolated, encapsulated, and resuable UI components
 * where styles dont elak outside and outside style dont affect inside
 * #shadow root in dom indicates shadow elements
 * structure: document dom->custom element->shadow root->internal dom
 * 2 types of shadow doms are present - open and closed,
 * closed shadow dom cannot be automated 
 * PW does not care abt if its shadow dom we can simply locate elemnets the usual ways
 * in selenium if shadow dom exists then we need to follow structure and reach to the element using java script
 * but PW uses auto piercing feature and handles it internaly
 * but it does not work if we recah to element using xpath
 */

//https://naveenautomationlabs.com/opencart/ui/shadow-dom.html
import {test} from "@playwright/test"
test('shadow dom element test', async ({ page }) => {
  await page.goto('https://naveenautomationlabs.com/opencart/ui/shadow-dom.html');
  await page.getByRole('button',{name:'Click Me'}).click();
  await page.waitForTimeout(1000);
  //click using css 
  await page.locator('#shadow-btn').click();
  
  //shadow 2
  await page.getByTestId('username-input').fill('tom');
  await page.getByTestId('email-input').fill('tom@test.com');
  await page.getByTestId('bio-textarea').fill('I am an automation QA');
  await page.getByTestId('submit-btn').click();

  //shadow 3- nested
  await page.getByTestId('inner-input').fill('this is nested shadow');
  let enteredVal=await page.getByTestId('inner-input').inputValue();
  console.log(enteredVal);


  //3level deep shadow
  await page.getByRole('button',{name:'Deep Click'}).click();

  //slotted shadow dom
  let slottedContent=await page.locator('span[slot="title"]').innerText();
  console.log("slotted content",slottedContent);
  await page.getByRole('button',{name:'Slotted Button'}).click();


  //shadow dom with checkboxes
  await page.getByRole('checkbox',{name:'Write Playwright tests'}).click();
  await page.waitForTimeout(1000);
  await page.getByRole('checkbox',{name:'Handle Shadow DOM locators'}).click();
  await page.waitForTimeout(1000);

  //dropdown
  await page.locator('#framework-select').selectOption('Playwright');
  
 
  await page.pause()



  
});