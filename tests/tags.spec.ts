/**
 * we can associate test with tags like @sanity, @smoke, @regression,
 * 1. add tag with test description (earlier version PW 1.45)
 * 2. use tag object as second parameter
 * 
 * to run tag wis ein terminal use --grep @sanity
 * if multiple then --grep "@sanity|@regression|@smoke"
 * to run all except one tag use --grep-invert @regression
 */
import {test} from "@playwright/test";
test('url test @sanity',async()=>{
    console.log("url test");
});

test('logo test @sanity',async()=>{
    console.log("logo test");
});
test('payment test @regression',async()=>{
    console.log("payment test");
});
test('cart test @regression @sanity',async()=>{
    console.log("cart test");
});
test('logout test @regression',async()=>{
    console.log("logout test");
});

//single tag
test('login test',{tag:'@regression'},async()=>{
    console.log("login test");
});
//multiple tags
test('search test',{tag:['@sanity','@smoke','@regression']},async()=>{
    console.log("search test");
});

//annotations - to attach details in report of that test in key -value pair
test('footer test',{
    annotation:{type:'bug',description:'https://jira.myproject.BUG_123'}},
    async()=>{
    console.log("footer test");
});

//multiple annotations are also allowed
test('header test',{
    tag:'@smoke',
    annotation:[{type:'bug',description:'https://jira.myproject.BUG_123'},
                {type:'flaky',description:'this test case fails frequently'}
    ]},
    async()=>{
    console.log("header test");
});