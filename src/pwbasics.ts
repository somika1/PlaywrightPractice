import { Browser, chromium, firefox, Page, webkit } from "@playwright/test";

(async()=>{
//if we dont give anything in channel then it will launch CFT by default

   //chrome
   //let browser:Browser=await chromium.launch({channel:'chrome',headless:false});

   //chromium : it will launch CFT (introduced recently in PW)
   //let browser:Browser=await chromium.launch({channel:'chromium',headless:false});

   //edge
   //let browser:Browser=await chromium.launch({channel:'msedge',headless:false});

   //if we have opera or brave installed in our system - those also we contain launch but channel property does not work for them
   //we need to provide exe file path with executablePath property
   //same thing for brave browser also, need to provide executable path
   //let browser:Browser=await chromium.launch({headless:false,executablePath:'/Applications/Opera.app/Contents/MacOS/Opera'});
   
   //launch Firefox using night build
  // let browser:Browser=await firefox.launch({headless:false});

    //launch safari using webkit
   let browser:Browser=await webkit.launch({headless:false});

   let page:Page=await browser.newPage();
   await page.goto('https://www.google.com');
   let title:string=await page.title();
   console.log('tile of page is :',title);
   let url:string=page.url();
   console.log('URL is :', url);
   await browser.close();
   
})();

