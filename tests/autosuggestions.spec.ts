import {test,expect} from '@playwright/test'

test("validating autosuggestions", async({page}) =>
{
    await page.goto("http://www.youtube.com");
    await page.getByPlaceholder("Search").fill("south indian love story");
    await page.waitForTimeout(3000);

    var allSuggestions = await page.locator(".ytSuggestionComponentLeftContainer");
    var count = await allSuggestions.count();

    for(var i=0;i<count;i++)
    {
        var text = await allSuggestions.nth(i).textContent();
        console.log(text);
        await expect(text).toContain("south indian love");
    }
})