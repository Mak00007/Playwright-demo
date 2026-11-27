import {test,expect} from "@playwright/test"
import loginData from "../TestData/loginData.json"

test("Validate json data", async({page}) =>
{
    await page.goto("https://practicetestautomation.com/practice-test-login/");

    await page.locator("//input[@name='username']").fill(loginData.username);
    await page.locator("//input[@name='password']").fill(loginData.password);
    await page.locator("//button[@id='submit']").click();

    await page.waitForTimeout(4000);
})