import {test,expect} from '@playwright/test'

test("Manage dropdown selection", async ({page}) =>
{
    await page.goto("https://www.testmuai.com/selenium-playground/input-form-demo/");
    await page.locator("[name=country]").selectOption({label:"Bolivia"});

    await page.waitForTimeout(4000);

})