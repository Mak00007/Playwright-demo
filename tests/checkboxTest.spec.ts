import {test,expect} from '@playwright/test'

test("Validation on checkbox", async({page}) =>
{
    await page.goto("https://www.testmuai.com/selenium-playground/checkbox-demo/");
    await page.waitForTimeout(3000);

    var checkboxes = await page.locator("//input[@type='checkbox']");
    var count = await checkboxes.count();
    console.log("Total checkboxes are: "+count);
    await expect (checkboxes.first()).not.toBeChecked();
    await checkboxes.last().check();
    if(await checkboxes.last().isChecked())
    {
        await checkboxes.last().uncheck();
    }
    await page.waitForTimeout(3000);

    console.log(await page.locator("//label[text()=' Option 4']").isEnabled());
    console.log(await checkboxes.nth(4).isEnabled());
})