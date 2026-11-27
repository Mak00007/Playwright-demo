import {test,expect} from '@playwright/test'

test("Handle checkbox", async ({page}) => 
{
    await page.goto("https://www.testmuai.com/selenium-playground/checkbox-demo/")
    await page.waitForTimeout(3000);

//    const element = await page.locator("//div[@class='mt-40']/label");
//    await element.check();
//    await page.waitForTimeout(3000);

//    var status: Boolean = await element.isChecked();
//    if(status==true)
//    {
//     await element.uncheck();
//    }
//    console.log("Respective check-box is successfully unchecked");
//    await page.waitForTimeout(3000);

   var items = await page.locator("//label");

   var count = await items.count();

   console.log("Total check-boxes are "+ count);


   for(var i:number=0; i<count; i++)
   {
        var item = await items.nth(i);
        console.log(await item.textContent());
   }
  await page.waitForTimeout(3000);
});