import { test } from '@playwright/test';
import { TodoMvcPage  } from '../../pages/todomvc-page';

test('add a todo', async ({ page }) => {
  const todoPage = new TodoMvcPage(page);
  await todoPage.goto();
  await todoPage.addTodo('Learn Playwright');
  await todoPage.expectTodoCount(1);
  await todoPage.expectTodoText(0, 'Learn Playwright');
});