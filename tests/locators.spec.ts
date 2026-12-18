import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/');
});

test('complete one todo and filter to active', async ({ page }) => {
  const newTodo = page.getByPlaceholder('What needs to be done?');

  await newTodo.fill('Practice getByRole');
  await newTodo.press('Enter');
  await newTodo.fill('Practice getByLabel');
  await newTodo.press('Enter');

  const firstTodo = page.getByTestId('todo-item').nth(0);
  await firstTodo.getByRole('checkbox').check();
  await expect(firstTodo).toHaveClass(/completed/);

  await page.getByRole('link', { name: 'Active' }).click();
  await expect(page.getByTestId('todo-item')).toHaveCount(1);
  await expect(page.getByTestId('todo-item')).toHaveText('Practice getByLabel');
});

test('mark all complete and clear completed', async ({ page }) => {
  const newTodo = page.getByPlaceholder('What needs to be done?');

  await newTodo.fill('First task');
  await newTodo.press('Enter');
  await newTodo.fill('Second task');
  await newTodo.press('Enter');

  await page.getByLabel('Mark all as complete').check();
  await expect(page.getByTestId('todo-item')).toHaveClass([
    'completed',
    'completed',
  ]);

  await page.getByRole('button', { name: 'Clear completed' }).click();
  await expect(page.getByTestId('todo-item')).toHaveCount(0);
});