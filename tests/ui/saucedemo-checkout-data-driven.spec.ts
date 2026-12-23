import { test } from '@playwright/test';
import { SauceDemoLoginPage } from '../../pages/saucedemo-login-page';
import { SauceDemoInventoryPage } from '../../pages/saucedemo-inventory-page';
import { SauceDemoCheckoutPage } from '../../pages/saucedemo-checkout-page';
import { checkoutErrors } from '../../test-data/saucedemo-users';

for (const data of checkoutErrors) {
  test(`checkout fails: ${data.name}`, async ({ page }) => {
    const loginPage = new SauceDemoLoginPage(page);
    const inventoryPage = new SauceDemoInventoryPage(page);
    const checkoutPage = new SauceDemoCheckoutPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addItemToCart('sauce-labs-backpack');
    await inventoryPage.goToCart();
    await checkoutPage.startCheckout();
    await checkoutPage.fillCustomerInfo(data.firstName, data.lastName, data.zip);
    await checkoutPage.expectCheckoutError(data.error);
  });
}