import { Page, Locator, expect } from '@playwright/test';

export class SauceDemoInventoryPage {
  readonly page: Page;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async addItemToCart(itemId: string) {
    await this.page.locator(`[data-test="add-to-cart-${itemId}"]`).click();
  }

  async removeItemFromCart(itemId: string) {
    await this.page.locator(`[data-test="remove-${itemId}"]`).click();
  }

  async expectCartCount(count: string) {
    await expect(this.cartBadge).toHaveText(count);
  }

  async expectCartEmpty() {
    await expect(this.cartBadge).toBeHidden();
  }
  async logout() {
  await this.page.locator('#react-burger-menu-btn').click();
  await this.page.locator('[data-test="logout-sidebar-link"]').click();
  }

  async openMenu() {
  await this.page.locator('#react-burger-menu-btn').click();
  }
}

