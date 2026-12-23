import { test, expect } from '@playwright/test';

const baseURL = 'https://jsonplaceholder.typicode.com';

test('GET comments returns list', async ({ request }) => {
  const response = await request.get(`${baseURL}/comments`);
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.length).toBe(500);
  expect(body[0]).toHaveProperty('email');
});

test('GET single comment returns correct postId', async ({ request }) => {
  const response = await request.get(`${baseURL}/comments/1`);
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.id).toBe(1);
  expect(body.postId).toBe(1);
});

test('GET album returns userId and title', async ({ request }) => {
  const response = await request.get(`${baseURL}/albums/1`);
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.userId).toBe(1);
  expect(body).toHaveProperty('title');
});