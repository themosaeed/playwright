import { waitForDebugger } from "inspector";
import { test } from "../src/fixture/fixture.ts";
import { portalData } from "../src/utils/data.ts";

test.beforeEach(async ({ page }) => {
    await page.goto(process.env.APP_URL!, { waitUntil: "load" });
});

test("Verify successful login", async ({ loginPage, homePage }) => {
    await loginPage.login(process.env.USERNAME!, process.env.PASSWORD!);
    await homePage.assertWelcomeSubHeaderIsVisible();
});
