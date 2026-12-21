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

  async expectCartCount(count: number) {
    await expect(this.cartBadge).toHaveText(count.toString());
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

  async sortByPriceLowToHigh() {
    await this.page.locator('[data-test="product-sort-container"]').selectOption('lohi');
  }

  async getAllPrices(): Promise<number[]> {
    const priceTexts = await this.page.locator('.inventory_item_price').allTextContents();
    return priceTexts.map((text) => parseFloat(text.replace('$', '')));
  }

  async openProduct(productName: string) {
    await this.page.getByText(productName, { exact: true }).click();
  }

  async expectProductDetail(productName: string) {
    await expect(this.page).toHaveURL(/inventory-item\.html/);
    await expect(
      this.page.locator('.inventory_details_name')
    ).toHaveText(productName);
  }

  async addItemFromDetailPage() {
    await this.page.locator('[data-test="add-to-cart"]').click();
  }

  async resetAppState() {
    await this.openMenu();
    await this.page.locator('[data-test="reset-sidebar-link"]').click();
  }
}



