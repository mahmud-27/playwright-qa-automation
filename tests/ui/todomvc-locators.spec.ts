import { test, expect } from '@playwright/test';
import { TodoMvcPage } from '../../pages/todomvc-page';

test.beforeEach(async ({ page }) => {
  const todoPage = new TodoMvcPage(page);
  await todoPage.goto();
});

test('complete one todo and filter to active', async ({ page }) => {
  const todoPage = new TodoMvcPage(page);
  await todoPage.addTodo('Practice getByRole');
  await todoPage.addTodo('Practice getByLabel');
  await todoPage.completeTodo(0);
  await todoPage.expectTodoCompleted(0);
  await todoPage.activeFilterLink.click();
  await todoPage.expectTodoCount(1);
  await todoPage.expectTodoText(0, 'Practice getByLabel');
});

test('mark all complete and clear completed', async ({ page }) => {
  const todoPage = new TodoMvcPage(page);
  await todoPage.addTodo('First task');
  await todoPage.addTodo('Second task');
  await todoPage.markAllComplete.check();
  await expect(todoPage.todoItems).toHaveClass(['completed', 'completed']);
  await todoPage.clearCompletedButton.click();
  await todoPage.expectTodoCount(0);
});