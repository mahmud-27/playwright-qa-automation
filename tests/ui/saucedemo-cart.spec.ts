import { test } from '@playwright/test';
import { SauceDemoLoginPage } from '../../pages/saucedemo-login-page';
import { SauceDemoInventoryPage } from '../../pages/saucedemo-inventory-page';

test.beforeEach(async ({ page }) => {
  const loginPage = new SauceDemoLoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await loginPage.expectProductsPage();
});

test('add one item to cart shows badge count 1', async ({ page }) => {
  const inventoryPage = new SauceDemoInventoryPage(page);

  await inventoryPage.addItemToCart('sauce-labs-backpack');
  await inventoryPage.expectCartCount('1');
});

test('remove item from cart clears the badge', async ({ page }) => {
  const inventoryPage = new SauceDemoInventoryPage(page);

  await inventoryPage.addItemToCart('sauce-labs-backpack');
  await inventoryPage.expectCartCount('1');

  await inventoryPage.removeItemFromCart('sauce-labs-backpack');
  await inventoryPage.expectCartEmpty();
});

test('add multiple items shows correct total count', async ({ page }) => {
  const inventoryPage = new SauceDemoInventoryPage(page);

  await inventoryPage.addItemToCart('sauce-labs-backpack');
  await inventoryPage.addItemToCart('sauce-labs-bike-light');
  await inventoryPage.addItemToCart('sauce-labs-bolt-t-shirt');

  await inventoryPage.expectCartCount('3');
});