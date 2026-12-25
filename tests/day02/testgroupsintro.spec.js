import {test} from "@playwright/test";

test.describe("", () => {

    test.beforeAll(async () => {

        console.log("before all tests")

    });

    test.afterAll(async () => {

        console.log("after all test cases");

    });

    test.beforeEach(async () => {

        console.log("after each test case");

    });

    
    test.afterEach(async () => {

        console.log("after each test case");

    });


    test("Test Case 1", async () => {

        console.log("test case 1 expected");

    });

    test("Test Case 2", async () => {

        console.log("test case 1 expected");
        
    });

    test("Test Case 3", async () => {

        console.log("test case 1 expected");
        
    });

});