import {test, expect} from '@playwright/test'

test("Mouse click", async ({page}) =>
{
    await page.setViewportSize({width:1680,height:962});
    await page.goto("https://www.youtube.com");
    await page.waitForTimeout(2000);
    await page.getByPlaceholder("Search").fill("south best romantic movies in 2023");
    await page.getByPlaceholder("Search").press("Enter");

    await page.waitForTimeout(4000);
})