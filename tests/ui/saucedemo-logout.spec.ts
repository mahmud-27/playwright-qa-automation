import { test, expect } from '@playwright/test';
import { SauceDemoLoginPage } from '../../pages/saucedemo-login-page';
import { SauceDemoInventoryPage } from '../../pages/saucedemo-inventory-page';

test('logout returns to login page', async ({ page }) => {
  const loginPage = new SauceDemoLoginPage(page);
  const inventoryPage = new SauceDemoInventoryPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await loginPage.expectProductsPage();

  await inventoryPage.logout();

  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(loginPage.loginButton).toBeVisible();
});