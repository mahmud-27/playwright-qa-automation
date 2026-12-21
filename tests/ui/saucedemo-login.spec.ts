import { test, expect } from '@playwright/test';
import { SauceDemoLoginPage } from '../../pages/saucedemo-login-page';

test.beforeEach(async ({ page }) => {
  const loginPage = new SauceDemoLoginPage(page);
  await loginPage.goto();
});

test('valid login reaches the Products page', async ({ page }) => {
  const loginPage = new SauceDemoLoginPage(page);

  await loginPage.usernameInput.fill('standard_user');
  await loginPage.passwordInput.fill('secret_sauce');

  await expect(loginPage.usernameInput).toHaveValue('standard_user');
  await expect(loginPage.passwordInput).toHaveValue('secret_sauce');

  await loginPage.loginButton.click();
  await loginPage.expectProductsPage();
});

test('wrong password shows a validation error', async ({ page }) => {
  const loginPage = new SauceDemoLoginPage(page);

  await loginPage.login('standard_user', 'wrong_password');
  await loginPage.expectLoginError(
    'Epic sadface: Username and password do not match any user in this service',
  );
});

test('locked out user shows error', async ({ page }) => {
  const loginPage = new SauceDemoLoginPage(page);

  await loginPage.login('locked_out_user', 'secret_sauce');
  await loginPage.expectLoginError(
    'Epic sadface: Sorry, this user has been locked out.',
  );
});

test('empty username shows error', async ({ page }) => {
  const loginPage = new SauceDemoLoginPage(page);

  await loginPage.login('', 'secret_sauce');
  await loginPage.expectLoginError(
    'Epic sadface: Username is required',
  );
});