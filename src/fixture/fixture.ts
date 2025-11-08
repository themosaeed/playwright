import { test as pages } from "@playwright/test";
import { LoginPage } from "../pages/loginPage";

type Fixture = {
    loginPage: LoginPage;
};

export const test = pages.extend<Fixture>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    }
});
