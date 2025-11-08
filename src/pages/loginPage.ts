import { expect, Locator, Page } from "@playwright/test";

export class LoginPage {
    private readonly username;
    private readonly password;

    constructor(page: Page) {
        this.username = page.getByRole("textbox", { name: "Username" });
        this.password = page.getByRole("textbox", { name: "Password" });
    }

    async login(username: string, password: string) {
        await this.username.fill(username);
    }

    async AssertSuccessfullLogout() {
        await expect(this.username).toBeVisible();
    }
}
