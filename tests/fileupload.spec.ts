import { FileChooser, test } from "@playwright/test";

/**
 * with html tag attribute type="file" use setInputFiles()
 * withouy type="file" tag use 
 * 
 */
test('single file upload test',async({page})=>{
   await page.goto('https://naveenautomationlabs.com/opencart/ui/file-upload.html');
   await page.locator('#single-file').setInputFiles('/Users/somika/Downloads/screenshot.png');
   await page.waitForTimeout(1000);
   //to override the file
   await page.locator('#single-file').setInputFiles('/Users/somika/Downloads/frame.spec.ts');
   await page.waitForTimeout(1000);
   //now if want to remove the same file, upload empty []
   await page.locator('#single-file').setInputFiles([]);
   await page.waitForTimeout(1000);
   
});

//<input type="file" multiple>
//multiple attribute supports multiple file uploads
test('multiple files upload test',async({page})=>{
   await page.goto('https://naveenautomationlabs.com/opencart/ui/file-upload.html');
   await page.locator('#multi-file').setInputFiles([
      '/Users/somika/Downloads/screenshot.png',
      '/Users/somika/Downloads/frame.spec.ts'
   ]);
   await page.waitForTimeout(1000);
   //to override the file
   await page.locator('#multi-file').setInputFiles('/Users/somika/Downloads/googlesearch.spec.ts');
   await page.waitForTimeout(1000);
   //now if want to remove the same file, upload empty []
   await page.locator('#multi-file').setInputFiles([]);
   await page.waitForTimeout(1000);
   
});

//without type="file" attribute
//waiyforevent and upload fies
//in selenium its not automatable
test(' file upload without type as file attribute test',async({page})=>{
   await page.goto('https://naveenautomationlabs.com/opencart/ui/file-upload.html');
  let [filechooser]=await Promise.all([
   page.waitForEvent('filechooser'),//it will wait for click event
   page.locator('#custom-upload-btn').click()//this will not open file upload/OS window because waitForEvent will handle it
  ]);
  //to upload single file
  await filechooser.setFiles('/Users/somika/Downloads/googlesearch.spec.ts');
  await page.waitForTimeout(2000);
  //to override or upload multiple files
  await filechooser.setFiles(['/Users/somika/Downloads/screenshot.png',
      '/Users/somika/Downloads/frame.spec.ts']);
   await page.waitForTimeout(2000);
    //to remove all uploaded files
   await filechooser.setFiles([]);
   await page.waitForTimeout(2000);  

   
});