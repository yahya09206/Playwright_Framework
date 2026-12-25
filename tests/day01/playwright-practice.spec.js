import {test} from "@playwright/test";

test("simple playwright test", async ({page}) => {

    // navigate to google.com
    await page.goto("https://www.google.com");

    await page.waitForTimeout(3000);

});