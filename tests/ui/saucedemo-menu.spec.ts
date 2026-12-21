import { test, expect } from '@playwright/test';
import { SauceDemoLoginPage } from '../../pages/saucedemo-login-page';
import { SauceDemoInventoryPage } from '../../pages/saucedemo-inventory-page';

test.beforeEach(async ({ page }) => {
  const loginPage = new SauceDemoLoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await loginPage.expectProductsPage();
});

test('menu navigation shows all menu links', async ({ page }) => {
  const inventoryPage = new SauceDemoInventoryPage(page);

  await inventoryPage.openMenu();

  await expect(page.locator('[data-test="inventory-sidebar-link"]')).toBeVisible();
  await expect(page.locator('[data-test="about-sidebar-link"]')).toBeVisible();
  await expect(page.locator('[data-test="logout-sidebar-link"]')).toBeVisible();
  await expect(page.locator('[data-test="reset-sidebar-link"]')).toBeVisible();
});

test('menu All Items returns to products page', async ({ page }) => {
  const inventoryPage = new SauceDemoInventoryPage(page);

  await inventoryPage.addItemToCart('sauce-labs-backpack');
  await inventoryPage.cartLink.click();
  await expect(page).toHaveURL(/cart\.html/);

  await inventoryPage.openMenu();
  await page.locator('[data-test="inventory-sidebar-link"]').click();

  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByText('Products')).toBeVisible();
});