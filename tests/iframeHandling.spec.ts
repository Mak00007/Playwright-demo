import {test,expect} from '@playwright/test'

test("validate iFrame elements", async({page}) =>
{
    await page.goto("https://jqueryui.com/autocomplete/");
    
    const iframeEle = await page.frameLocator(".demo-frame");
    await iframeEle.getByLabel("Tags: ").fill("Typescript");

    await page.waitForTimeout(3000);
})