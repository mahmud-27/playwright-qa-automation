import { test } from '@playwright/test';
import { TodoPage } from '../pages/todo-page';

test('add a todo', async ({ page }) => {
  const todoPage = new TodoPage(page);
  await todoPage.goto();
  await todoPage.addTodo('Learn Playwright');
  await todoPage.expectTodoCount(1);
  await todoPage.expectTodoText(0, 'Learn Playwright');
});