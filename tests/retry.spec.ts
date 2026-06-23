
/**
 * retry can be configured in 2 ways 
 * 1. config file - default config
 * 2. inside test.describe()
 * retry means if test case fails then it will retry execution for given number of times 
 * if retry is 3 and test case passed at 2nd attempt then test case will be marked as pass, 3rd attempt will not happen
 * not a good practice to implement retry instead fix the test case
 * should we use retry? - its an anti pattern and debatable
 */
import {expect, test} from "@playwright/test";
test.describe('login related tests',async()=>{
    test.describe.configure({retries:2}); //will override the config file retries
    test('title test',async()=>{
    console.log("title test");
    expect(1).toBe(2);
});


test('reset password test',async()=>{
    console.log("reset password test");
});  
});  

 test('title test',async()=>{
    console.log("title test");
    expect(1).toBe(2);// fail assertion
});