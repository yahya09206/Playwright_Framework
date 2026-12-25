import {test} from "@playwright/test";

test.describe("Test Group", () => {

    test.beforeEach(async ({page}) => {

        await page.goto("https://the-internet.herokuapp.com/");
    })

    test("innerTexT(): retrieves the visible text", async ({page}) => {

        let headerElement = page.locator("//h1[@class='heading']");
        let actualText = await headerElement.innerText();

        console.log(actualText)


    });

    test("inputValue()", async ({page}) => {

        let inputsLink = page.getByText("Inputs").first();
        await inputsLink.click();

        let inputBox = page.locator("//input[@type='number']");

        await page.waitForTimeout(3000);

        await inputBox.fill("123");

        await page.waitForTimeout(3000);

        let actualInput = await inputBox.inputValue();

        console.log(actualInput);




    });

    test("getAttribute()", async ({page}) => {


    });
})