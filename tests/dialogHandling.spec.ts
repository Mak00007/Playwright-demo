import {test, expect} from '@playwright/test'

test("validation of pop-up alert", async ({page}) =>
{
    await page.goto("https://www.testmuai.com/selenium-playground/javascript-alert-box-demo/");
    await page.waitForTimeout(4000);

    page.on('dialog', async dialog => 
    {
        await dialog.dismiss();
       
    })

    await page.locator("(//button[text()='Click Me'])[2]").click();
    await page.waitForTimeout(4000);



})