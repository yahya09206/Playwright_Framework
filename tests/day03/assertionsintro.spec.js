import {test, expect} from "@playwright/test";

test.describe("Test group", () => {

    test.beforeEach(async ({page}) => {

        page.goto("https://the-internet.herokuapp.com/");

        await expect(page).toHaveTitle("The Internet");

    });

    test("Verify checkboxes are checked", async ({page}) => {

        await page.getByText("Checkboxes").click();

        let firstCheckbox = page.locator('#checkboxes input[type="checkbox"]').first();
        let secondCheckbox = page.locator('#checkboxes input[type="checkbox"]').nth(1);

        await firstCheckbox.check();
        await secondCheckbox.check();

        await expect(firstCheckbox).toBeChecked();
        await expect(secondCheckbox).toBeChecked();

        //expect(await firstCheckbox.isChecked).toBeTruthy();

    });

    test("Verify checkboxes are unchecked", async ({page}) => {


    });

    test("Verify text of the element", async ({page}) => {


    });
});