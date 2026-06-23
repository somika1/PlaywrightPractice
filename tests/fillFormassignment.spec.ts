import { test, expect, chromium, Browser, Page } from '@playwright/test';

test('fill for assignment test', async ({ page }) => {
  await page.goto('https://www.magupdate.co.uk/magazine-subscription/phrr');
  await page.getByRole('radio',{name:'I do not wish to receive FREE copies of HR Magazine regularly.'}).click();
  //some using getByPlaceholder for practice
  await page.getByPlaceholder('Title').first().fill('Mr.');
  await page.getByPlaceholder('Initials').fill('JT');
  //using getByRole for practice
  await page.getByRole('textbox',{name:'Forename'}).fill('James');
  await page.getByRole('textbox',{name:'Surname'}).fill('Test');
  await page.getByRole('textbox',{name:'Internal Routing Code'}).fill('123');
  await page.getByRole('textbox',{name:'Direct Email'}).fill('James.test@gmail.com');
  await page.getByRole('textbox',{name:'Direct Telephone'}).fill('12345678');
  await page.getByRole('textbox',{name:'Job Title'}).fill('Consultant');
  
  await page.getByRole('textbox',{name:'Company Name'}).fill('IBM');
  await page.getByRole('textbox',{name:'Address Line 1'}).fill('street 1');
  await page.getByRole('textbox',{name:'Address Line 2'}).fill('colony 2');
  await page.getByRole('textbox',{name:'Address Line 3'}).fill('whitefield');
  await page.getByRole('textbox',{name:'Town / City'}).fill('Bengaluru');
  await page.getByRole('textbox',{name:'County / State'}).fill('KA');
  await page.locator('#Contact_CountryCode').selectOption({label:'India'});
  await page.getByRole('textbox',{name:'Postcode / Zipcode'}).fill('10001');
  await page.getByRole('textbox',{name:'Company Telephone Number'}).fill('87645423');
  await page.getByRole('textbox',{name:'Company Website'}).fill('www.ibm.com');
  await page.locator('#Question-100034').selectOption({label:'Digital'});
  await page.locator('#Question-758').selectOption({label:'Finance Director'});
  await page.locator('#Question-875').fill('NA');
  await page.locator('#Question-759').selectOption({label:'Construction'});
  await page.locator('#Question-876').fill('NA');
  await page.getByRole('checkbox',{name:'CSR (Corporate Social Responsibility)'}).click();
  await page.getByRole('checkbox',{name:'Global Mobility'}).click();
  await page.getByRole('checkbox',{name:'Legal Services'}).click();
  await page.getByRole('checkbox',{name:'Talent'}).click();
  await page.locator('#Question-874').fill('5');
  
  //await page.getByRole('combobox',{name:'Question-762'}).selectOption({label:'None'});
  await page.locator('#Question-762').selectOption({label:'None'});
  await page.locator('#Question-763').selectOption({label:'None'});
  await page.locator('#Question-639').fill('SA');
  await page.waitForTimeout(4000);
});