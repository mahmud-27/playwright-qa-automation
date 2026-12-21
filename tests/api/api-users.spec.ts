import { test, expect } from '@playwright/test';

const baseURL = 'https://jsonplaceholder.typicode.com';

test('GET all users returns 10 users', async ({ request }) => {
  const response = await request.get(`${baseURL}/users`);

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.length).toBe(10);
  expect(body[0]).toHaveProperty('email');
});

test('GET user posts returns posts for user 1', async ({ request }) => {
  const response = await request.get(`${baseURL}/users/1/posts`);

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.length).toBeGreaterThan(0);
  expect(body[0].userId).toBe(1);
});

test('GET todos checks completed field', async ({ request }) => {
  const response = await request.get(`${baseURL}/todos/1`);

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.id).toBe(1);
  expect(typeof body.completed).toBe('boolean');
});
