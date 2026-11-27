import {test,expect} from '@playwright/test'

test("Validate webtable", async({page}) =>
{
    await page.goto("https://www.testmuai.com/selenium-playground/table-sort-search-demo/");
    await page.waitForTimeout(3000);
    
    //fetch the no. of columns
    var colCount = await page.locator("//table[@id='example']/thead/tr/th").count();
    console.log("no. of columns:- ",colCount);
    await expect(colCount).toBe(4);

    //fetch the no. of rows
    var rowCount = await page.locator("//table[@id='example']/tbody/tr").count();
    console.log("Total no. of Rows:- ",rowCount);
    await expect(rowCount).toBe(10);

    await page.waitForTimeout(2000);

})