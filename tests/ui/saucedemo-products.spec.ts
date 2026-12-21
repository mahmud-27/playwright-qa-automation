import { test, expect } from '@playwright/test';
import { SauceDemoLoginPage } from '../../pages/saucedemo-login-page';
import { SauceDemoInventoryPage } from '../../pages/saucedemo-inventory-page';

test.beforeEach(async ({ page }) => {
    const loginPage = new SauceDemoLoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.expectProductsPage();

    const inventoryPage = new SauceDemoInventoryPage(page);
    await inventoryPage.resetAppState();


});

test('sort products price low to high', async ({ page }) => {
    const inventoryPage = new SauceDemoInventoryPage(page);

    await inventoryPage.sortByPriceLowToHigh();

    const prices = await inventoryPage.getAllPrices();
    const sortedPrices = [...prices].sort((a, b) => a - b);

    expect(prices).toEqual(sortedPrices);
});

test('product detail page opens', async ({ page }) => {
    const inventoryPage = new SauceDemoInventoryPage(page);

    await inventoryPage.openProduct('Sauce Labs Backpack');
    await inventoryPage.expectProductDetail('Sauce Labs Backpack');
});

test('add item from detail page shows badge 1', async ({ page }) => {
    const inventoryPage = new SauceDemoInventoryPage(page);

    await inventoryPage.openProduct('Sauce Labs Backpack');
    await inventoryPage.addItemFromDetailPage();
    await inventoryPage.expectCartCount(1);
});

