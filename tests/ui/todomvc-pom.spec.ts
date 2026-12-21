import { test } from '@playwright/test';
import { TodoMvcPage } from '../../pages/todomvc-page';

test.describe('TodoMVC with Page Object Model', () => {
  let todoPage: TodoMvcPage;

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoMvcPage(page);
    await todoPage.goto();
  });

  test('add and complete a todo using POM', async () => {
    await todoPage.addTodo('Learn Page Object Model');
    await todoPage.expectTodoCount(1);
    await todoPage.expectTodoText(0, 'Learn Page Object Model');
    await todoPage.completeTodo(0);
    await todoPage.expectTodoCompleted(0);
  });

  test('filter active using POM', async () => {
    await todoPage.addTodo('First task');
    await todoPage.addTodo('Second task');
    await todoPage.completeTodo(0);
    await todoPage.activeFilterLink.click();
    await todoPage.expectTodoCount(1);
    await todoPage.expectTodoText(0, 'Second task');
  });
});