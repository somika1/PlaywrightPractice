/**
 * after entering the url, we want all the elements to be loaded in the page
 * for that PW offers some options to define that page load state
 * its available in goto() with property name waitUntil and they are 4
 * 1. load - if we dont give then also load is selected, it waits until all elemnets on the page is loaded
 * 2. domcontentloaded : it waits until dom is loaded, but not recommended as dom loads faster than page so test script might fail if element is not there
 * 3. networkidle - its already discouraged by PW team, its for when network is idle for 500 ms , means no interaction with any API or server, applicable for very static application
 * 4. commit - not useful, it works when first response byte is received from server, but mostly we wait until everything is received from server
 * we have one timeout property also, a hard code wait, it will wait for that time to load the page 
*/

import { test } from "@playwright/test";

test('page load test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register',{waitUntil:'load',timeout:3000});

});