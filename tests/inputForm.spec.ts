import {test,expect} from '@playwright/test'

test("Submitting input form", async({page}) =>
{
    await page.goto("https://www.testmuai.com/selenium-playground/input-form-demo/");
    await page.locator("//input[@id='name']").fill("Manoj Kumar");
    await page.locator("//input[@id='inputEmail4']").fill("manoj.bnglr@gmail.com");
    await page.locator("//input[@id='inputPassword4']").fill("Makky@04");
    await page.locator("//input[@id='company']").fill("infosys");
    await page.locator("//input[@id='websitename']").fill("https://www.infosys.com/");
    await page.locator("//select[@name='country']").selectOption("IN");
    await page.locator("//input[@id='inputCity']").fill("Pune");
    await page.locator("//input[@id='inputAddress1']").fill("Church Street");
    await page.locator("//input[@id='inputAddress2']").fill("Lane 4");
    await page.locator("//input[@id='inputState']").fill("Maharastra");
    await page.locator("//input[@id='inputZip']").fill('411015');
    await page.waitForTimeout(2000);
    await page.getByRole("button",{name:"Submit"}).click();
    await page.waitForTimeout(9000);
})