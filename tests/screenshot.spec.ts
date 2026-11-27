import {test,expect} from '@playwright/test'

test("Capture Screenshot", async({page}) => 
{
    await page.goto("https://www.testmuai.com/selenium-playground/");

    await page.locator("(//button[text()='Book a Demo'])[1]").click();

    await page.waitForTimeout(5000);
    
    await page.screenshot({path : "schedule_demo.png"});

    let image = await page.locator("//img[@title='TestMu AI Logo']");
    await image.screenshot({path: "logo.jpg"});

    await page.screenshot({path: "fullpage.jpg", fullPage:true});

   
})