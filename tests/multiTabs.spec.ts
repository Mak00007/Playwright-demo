import {test,expect} from '@playwright/test'

test("validate new tabs", async ({page,context}) =>
{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    var promise =context.waitForEvent("page");
    await page.locator("//a[text()='OrangeHRM, Inc']").click();
    var newPage = await promise;
    await expect(newPage.title(),"OrangeHRM: All in One HR Software for Businesses | OrangeHRM");
    await page.bringToFront();
    await expect(page.title(),"OrangeHRM");
});