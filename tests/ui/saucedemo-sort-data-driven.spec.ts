import { test, expect } from '@playwright/test';
import { SauceDemoLoginPage } from '../../pages/saucedemo-login-page';
import { SauceDemoInventoryPage } from '../../pages/saucedemo-inventory-page';
import { sortOptions } from '../../test-data/saucedemo-users';

for (const option of sortOptions) {
    test(`sort products: ${option.name}`, async ({ page }) => {
        const loginPage = new SauceDemoLoginPage(page);
        const inventoryPage = new SauceDemoInventoryPage(page);
        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');
        await inventoryPage.sortBy(option.value);
        const prices = await inventoryPage.getAllPrices();
        if (option.value === 'lohi') expect(prices).toEqual([...prices].sort((a, b) => a - b));
        if (option.value === 'hilo') expect(prices).toEqual([...prices].sort((a, b) => b - a));
        const names = await inventoryPage.getAllProductNames();
        if (option.value === 'az') expect(names).toEqual([...names].sort());
        if (option.value === 'za') expect(names).toEqual([...names].sort().reverse());
    });
}