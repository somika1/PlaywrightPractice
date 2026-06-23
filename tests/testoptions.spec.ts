/**
 * to skip the test test.skip
 * to run only test test.only
 * skip and fixme both will be skipped but for skip annotation will be skip in report and for fixme annotation will be fix me in report
 */

import {test} from "@playwright/test";
//this will not execute  it will come in skipped category in html report
test.skip('url test',async()=>{
    console.log("url test");
});

//if you run full file only below test will execute
test('logo test',async()=>{
    console.log("logo test");
});
test('payment test',async()=>{
    test.fixme(); //known issue - will fix it later
    console.log("payment test");
});

//will be marked as failed in report
test('cart test',async()=>{
    test.fail(); //this is expected to fail --known bug or any reason
    console.log("cart test");
});
test('logout test',async()=>{
    console.log("logout test");
});

//can be grouped tests
//multiple groups or nested groups can be created using describe
//test.describe() is used to design the test suites
test.describe('login related tests',async()=>{
    test('title test',async()=>{
    console.log("title test");
});


test('reset password test',async()=>{
    console.log("reset password test");
});  
});

//test shoul be :
//parallel mode
//AAA
//isolation mode- no dependency - independent



//CRUD options -- 
//test case:1
//create a user , user =123
//get the user, user=123
//delete the user , user =123
//get the user to confirm , user =123

//test case:2
//create a user , user =123
//get the user, user=123
//update the user , user =123
//get the user to confirm , user =123
