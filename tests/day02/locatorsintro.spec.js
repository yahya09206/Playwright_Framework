import {test} from "@playwright/test";

test("Navigate to google website", async ({page}) => {

    await page.goto("https://www.google.com");

    await page.waitForTimeout(3000);

    // locator has autowaiting
    let searchBox = page.locator("//div/textarea[@class='gLFyf']");

    searchBox.fill("CYDEO");

    await page.waitForTimeout(3000);

    await searchBox.press("Enter");

    await page.waitForTimeout(3000);


});