import { Page, Locator, expect } from '@playwright/test';

export class TodoMvcPage {
  readonly page: Page;
  readonly newTodo: Locator;
  readonly todoItems: Locator;
  readonly markAllComplete: Locator;
  readonly clearCompletedButton: Locator;
  readonly activeFilterLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newTodo = page.getByPlaceholder('What needs to be done?');
    this.todoItems = page.getByTestId('todo-item');
    this.markAllComplete = page.getByLabel('Mark all as complete');
    this.clearCompletedButton = page.getByRole('button', { name: 'Clear completed' });
    this.activeFilterLink = page.getByRole('link', { name: 'Active' });
  }

  async goto() {
    await this.page.goto('https://demo.playwright.dev/todomvc/');
  }

  async addTodo(text: string) {
    await this.newTodo.fill(text);
    await this.newTodo.press('Enter');
  }

  async completeTodo(index: number) {
    await this.todoItems.nth(index).getByRole('checkbox').check();
  }

  async expectTodoCount(count: number) {
    await expect(this.todoItems).toHaveCount(count);
  }

  async expectTodoText(index: number, text: string) {
    await expect(this.todoItems.nth(index)).toHaveText(text);
  }

  async expectTodoCompleted(index: number) {
    await expect(this.todoItems.nth(index)).toHaveClass(/completed/);
  }
}