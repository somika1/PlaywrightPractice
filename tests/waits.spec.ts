/**
 * in PW, we have auto wait in buit feature, if we dont define wait explicity then it will use the default timeout
 * the default timeout is 30 secs
 * expect also have default timeout which is 5 secs
 * but we can define or override these wait as per our own requirement
 * this can be done in 2 ways- 1. wait methods 2. config file
 * we have below wait methods:-
 * 1. waitForSelector() -> its a legacy/old method---not recommended now -> 
 *  drawbacks: only uses css and xpath not semantic based locators
 *              its state property only has 2 states : attached, visible
 *              it is prone to give stale element refrenece error because of locator startegies limitation
 *              it has timeout property as well which can override global timeout
 *              can directly use action inline
 *              returns promise with ElementHandle<SVGElement|HTMLElement>
 * 2. waitForLoadState() -> this wait is for pageload, checks if page is loaded based on given state
 *                          we have waitUntil property with goto method also that will work on the provided url to load
 *                          this can be given when new page opens inside test
 *                          can be used with multiple window handling test cases
 *                          it supports 3 states only: load, domcontentloaded,networkidle
 *                          this can override global timeout not navigationTimeout
 *                          if page is taking more time to load and we defined less time then it will fail 
 *                          works for pages, goto(), all navigation methods and reload()
 * 3. waitForURL()->   checks only if loaded url matches with the url passed in this method
 *                     does not care about if page is loaded fully only checks the url
 *                     it can override navigationTimeout from config file
 *                     we can pass regular express in this
 *                     goto() has base url then click on something so only last part of url changes in that case can wait for that last part being added in url
 *                      as soon as url matches this step is passed, will not wait for page to load
 * 4. waitFor()-> this has 4 states - attached(loaded in dom), detached(not loaded in dom),hidden(not loaded on page) ,visible(loaded is page)
 *                 unlike waitForSelector() it works for all locator strategies
 *                 it overrides global timeout
 *                 minimize the chances of stale element error
 *                 better than waitForSelector()
 *                  return promise with void
 * 5. waitForEvent()-> applicable for the event based waits like-download, dialog,filechooser,page
 * 6. expect() wait -> expect has default wait of 5 secs but it can be overridden
 *                      expect().validationmethod({timeout:6000})
 *                      or globally can be defined in config file expect:{timeout:4000}
 *                      whatever written within test or API level will get preference
 * 7. PW action wait-> applicable for action performed like click,fill,check etc
 *                     in config file it can be defined under use object actionTimeout:10000
 *                      which can be overridden by expect step timeout
 *                      can also be given test.use({actionTimeout:2000})
 * 8. navigationTimeout-> applicable for navigation based
 *                      can be defined under use object in config file
 *                      will works on page loads
 *                      can be overridden by goto({timeout}), goBack({timeout}), goForward({timeout}), reload({timeout}), waitForLoadState({timeout})
 * test.settimeout(5000)-> can explicitly mention timeout for particular test case if its taking more or less than global timeout
 * 
 * if we dont give any time then max timeout is 30 secs for everything except assertion timeout which is 5secs by default
 * in config file -> global level : timeout, expect:{timeout}, under use object means object level or element level : actionTimeout,navigationTimeout
 * if timeout mention inside script or API level will override the config file timeouts
 * 
 *          
 *                               
 */

import {expect, test} from "@playwright/test";

test("waits test", async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    //1. waitForSelector()
    (await page.waitForSelector('#input-firstname',{timeout:20000,state:'visible'})).fill('test');
    //2.waitForLoadState()
    await page.getByRole('link',{name:'Forgotten Password'}).first().click();
    await page.waitForLoadState("load",{timeout:50});
    //3. waitForURL()
    await page.waitForURL(/.*forgotten.*/,{timeout:4000,waitUntil:'load'});
    //4.waitFor()
    await page.getByRole('heading',{name:'Forgot Your Password?',exact:true}).waitFor({state:'visible',timeout:3000});
    //assertion wait
    expect(page.getByRole('heading',{name:'Forgot Your Password?',exact:true})).toHaveText('Forgot Your Password?',{timeout:2000});

    //below code will not give any error because its simply an assignment to variable, not performing any action on page
    let locator=page.locator('#someinputid');
    console.log(locator);
    await page.pause();
});