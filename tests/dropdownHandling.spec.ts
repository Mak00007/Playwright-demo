import {test,expect} from '@playwright/test'

test("Validation of Dropdown selection", async({page}) =>
{
    await page.goto("https://www.testmuai.com/selenium-playground/input-form-demo/");
    await page.waitForTimeout(3000);

    await page.locator("//select[@name='country']").selectOption("QA");
    await page.waitForTimeout(3000);
})