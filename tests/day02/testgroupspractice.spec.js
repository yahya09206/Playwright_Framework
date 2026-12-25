import {test} from "@playwright/test";

test.describe("The-internet", () => {

    test.beforeEach(async ({page}) => {

        await page.goto("https://the-internet.herokuapp.com/");


    })

    test.afterEach(async ({page}) => {

        await page.waitForTimeout(3000);

    });

    test("title of page", async ({page}) => {
        
        console.log(await page.title());

        //await page.waitForTimeout(3000);

    });

    test("url of page", async ({page}) => {

        console.log(page.url());

        //await page.waitForTimeout(3000);

    });


});