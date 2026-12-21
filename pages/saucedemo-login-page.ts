import { Page, Locator, expect } from '@playwright/test';

export class SauceDemoLoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly productsHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.locator('[data-test="error"]');
    this.productsHeading = page.getByText('Products');
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async expectProductsPage() {
    await expect(this.page).toHaveURL(/inventory\.html/);
    await expect(this.productsHeading).toBeVisible();
  }

  async expectLoginError(message: string) {
    await expect(this.errorMessage).toHaveText(message);
    await expect(this.page).toHaveURL('https://www.saucedemo.com/');
  }
}