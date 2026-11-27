import {test,expect} from "@playwright/test"

test("Validate xhamster alert", async ({page}) =>
{
    await page.goto("https://onclusive.com/");

    let name = await page.locator("(//a[text()='Request a demo'])[2]").textContent();
    console.log("Text displays as" + name);
   
})