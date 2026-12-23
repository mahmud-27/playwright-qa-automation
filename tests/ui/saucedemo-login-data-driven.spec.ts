import { test } from '@playwright/test';
import { SauceDemoLoginPage } from '../../pages/saucedemo-login-page';
import { invalidUsers } from '../../test-data/saucedemo-users';

for (const user of invalidUsers) {
    test(`login fails: ${user.name}`, async ({ page }) => {
        const loginPage = new SauceDemoLoginPage(page);
        await loginPage.goto();
        await loginPage.login(user.username, user.password);
        await loginPage.expectLoginError(user.error);
    });
}