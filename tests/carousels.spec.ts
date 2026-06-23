import { test } from "@playwright/test";
test("caraousels test", async ({ page }) => {
  await page.goto("https://naveenautomationlabs.com/opencart/ui/carousel.html");
  await page.locator("#carouselTrack").waitFor({state:'visible'});
  let list = await page.locator("#carouselTrack .product-card").all();
  console.log("length of list", list.length);
  let expectedName = "Elite electronics station 11";
  outerloop:
  while (true) {
    for (let item of list) {
      let name = await item.getByRole("heading", { level: 2 }).innerText();
      if (name.includes('Turbo Gaming')) {
        await item.highlight();
        await page.waitForTimeout(1000);
        break outerloop;
      }
    }
    let nextButton=page.getByRole('button',{name:'Scroll next products'});
    let isDisabled=await nextButton.isDisabled();
    if(isDisabled){
        console.log("pagination is over");
        break;
    }
    
        await nextButton.click();
        await page.waitForTimeout(3000);
        await page.locator("#carouselTrack").waitFor({state:'visible'});
   
  }
  await page.pause();
});
