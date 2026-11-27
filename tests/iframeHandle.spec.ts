import {test,expect} from "@playwright/test"

test("validate iFrame", async({page}) => 
{
    await page.goto("https://jqueryui.com/autocomplete/");

    let myFrame= await page.frameLocator(".demo-frame");
    await myFrame.locator(".ui-autocomplete-input").fill("Happy Dhanteras");

    await page.waitForTimeout(3000);
})