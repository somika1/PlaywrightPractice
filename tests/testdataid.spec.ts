
/**Playwright has method to locate element using data-testid attribute
 * this data-testid can be anything based on projects and team decides if they want to use any data-testid for unique identification
 * but the disadvatage with this are - unnecessary heavy dom and sometime dev are not in sync they might forget to give this attribute so there is a dependency
 * but if asked and decided by team then we have PW method call getByTestid()
 * by default playwright supports attribute format as data-testid
 * but if dev team wants to follow something else then we need to define it explicitly
 * for this, in playwright config file, under use object, define testIDAttribute:'data-selenium' 
 * this attribute can be anything you can assign id, name, class or anything
 */
import { test } from "@playwright/test";

test('test data id attribute test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/data-testid-page.html');
    await page.getByTestId('username-input').fill('test@gmail.com');
    await page.pause();
    
});

//for below one custom id is set in config file so between both 1 will fail and 1 will pass 
//because one refer to default test id and another refer to custom test id
test('custom test data id test',async ({page})=>{
    await page.goto('https://app.hubspot.com/login');
    await page.getByTestId('email-input-field').fill('test@gmail.com');
    await page.waitForTimeout(5000);
})