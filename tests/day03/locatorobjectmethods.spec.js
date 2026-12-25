import {test} from "@playwright/test";

test.describe("", () => {

    test.beforeEach(async ({page}) => {

        await page.goto("https://the-internet.herokuapp.com");

    });

    // test.afterEach(async ({page}) => {


    // });
    

    test("Check method", async ({page}) => {

        let checkboxesLink = page.getByText("Checkboxes");
        await checkboxesLink.click();

        await page.waitForTimeout(3000);

        let checkbox1 = page.locator('#checkboxes input[type="checkbox"]').first();

        await checkbox1.check();

        await page.waitForTimeout(3000);

    });

    test("Uncheck method", async ({page}) => {

        let checkboxesLink = page.getByText("Checkboxes");
        await checkboxesLink.click();

        let checkbox1 = page.locator('#checkboxes input[type="checkbox"]').nth(1);

        await checkbox1.uncheck();

        await page.waitForTimeout(3000);



    });

    test("SelectOption method", async ({page}) => {

        let dropdownLink = page.getByText("Dropdown").nth(1);
        await dropdownLink.click();

        await page.waitForTimeout(3000);

        let simpleDropdown = page.locator("//select[@id='dropdown']");

        await page.waitForTimeout(3000);


    });


});