import {test,expect} from '@playwright/test'

test("Alert handling", async({page}) =>
{
    await page.goto("https://www.testmuai.com/selenium-playground/javascript-alert-box-demo/");
    await page.waitForTimeout(2000);

    page.on("dialog", async dialog =>
    {
        console.log(await dialog.message())
        await dialog.accept("Makky is my name");
    })

   
   await page.locator("(//button[text()='Click Me'])[3]").click();
   await page.waitForTimeout(4000);
});