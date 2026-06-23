/**
 * before : beforeEach (runs before each test case in this file), beforeAll (run once before all test cases in this file)
 * after : afterEach (runs after each test case in this file), afterAll (run once before all test cases in this file)
 * perfect sequence can be seen if 1 worker is assigned
 * hooks will be visible in report also
 * 
 */

import {test} from "@playwright/test";

test.beforeAll(async()=>{
    console.log("run before all tests");
});

test.beforeEach(async()=>{
    console.log("run before each test");
});

test('url test',async()=>{
    console.log("url test");
});

test('logo test',async()=>{
    console.log("logo test");
});
test('payment test',async()=>{
    console.log("payment test");
});
test('cart test',async()=>{
    console.log("cart test");
});
test('logout test',async()=>{
    console.log("logout test");
});

test.afterAll(async()=>{
    console.log("run after all tests");
});

test.afterEach(async()=>{
    console.log("run after each test");
});