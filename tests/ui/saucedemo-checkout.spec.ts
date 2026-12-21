import { test } from '@playwright/test';
import { SauceDemoLoginPage } from '../../pages/saucedemo-login-page';
import { SauceDemoInventoryPage } from '../../pages/saucedemo-inventory-page';
import { SauceDemoCheckoutPage } from '../../pages/saucedemo-checkout-page';

test.beforeEach(async ({ page }) => {
  const loginPage = new SauceDemoLoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await loginPage.expectProductsPage();
});

test('complete checkout flow places the order', async ({ page }) => {
  const inventoryPage = new SauceDemoInventoryPage(page);
  const checkoutPage = new SauceDemoCheckoutPage(page);

  await inventoryPage.addItemToCart('sauce-labs-backpack');
  await inventoryPage.expectCartCount('1');
  await inventoryPage.cartLink.click();

  await checkoutPage.startCheckout();
  await checkoutPage.fillCustomerInfo('MD', 'Alim', '75063');
  await checkoutPage.finishOrder();
  await checkoutPage.expectOrderComplete();
});

test('checkout with empty first name shows error', async ({ page }) => {
  const inventoryPage = new SauceDemoInventoryPage(page);
  const checkoutPage = new SauceDemoCheckoutPage(page);

  await inventoryPage.addItemToCart('sauce-labs-backpack');
  await inventoryPage.cartLink.click();

  await checkoutPage.startCheckout();
  await checkoutPage.fillCustomerInfo('', 'Alim', '75063');
  await checkoutPage.expectCheckoutError('Error: First Name is required');
});