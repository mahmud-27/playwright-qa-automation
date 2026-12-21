import { test, expect } from '@playwright/test';

const baseURL = 'https://jsonplaceholder.typicode.com';

test('GET posts returns 200 and list', async ({ request }) => {
  const response = await request.get(`${baseURL}/posts`);

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.length).toBeGreaterThan(0);
  expect(body[0]).toHaveProperty('id');
  expect(body[0]).toHaveProperty('title');
});

test('GET single post returns correct id', async ({ request }) => {
  const response = await request.get(`${baseURL}/posts/1`);

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.id).toBe(1);
  expect(body.userId).toBe(1);
});

test('POST create post returns 201', async ({ request }) => {
  const response = await request.post(`${baseURL}/posts`, {
    data: {
      title: 'Playwright API test',
      body: 'Created by MD Alim portfolio test',
      userId: 1,
    },
  });

  expect(response.status()).toBe(201);

  const body = await response.json();
  expect(body.title).toBe('Playwright API test');
  expect(body.id).toBeTruthy();
});

test('GET invalid post returns 404', async ({ request }) => {
  const response = await request.get(`${baseURL}/posts/99999`);

  expect(response.status()).toBe(404);
});

test('PUT update post returns 200', async ({ request }) => {
  const response = await request.put(`${baseURL}/posts/1`, {
    data: {
      id: 1,
      title: 'Updated title',
      body: 'Updated body',
      userId: 1,
    },
  });

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.title).toBe('Updated title');
});

test('DELETE post returns 200', async ({ request }) => {
  const response = await request.delete(`${baseURL}/posts/1`);

  expect(response.status()).toBe(200);
});

test('GET comments for post returns list', async ({ request }) => {
  const response = await request.get(`${baseURL}/posts/1/comments`);

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.length).toBeGreaterThan(0);
  expect(body[0].postId).toBe(1);
  expect(body[0]).toHaveProperty('email');
});

test('GET user returns name and email', async ({ request }) => {
  const response = await request.get(`${baseURL}/users/1`);

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.id).toBe(1);
  expect(body).toHaveProperty('name');
  expect(body).toHaveProperty('email');
});