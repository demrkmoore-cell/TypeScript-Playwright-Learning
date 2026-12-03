import { test, expect } from '@playwright/test';

const apiBaseUrl = 'https://jsonplaceholder.typicode.com';

test('GET request returns a successful response', async ({ request }) => {
  const response = await request.get(`${apiBaseUrl}/posts/1`);

  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();
});

test('GET response contains the expected JSON data', async ({ request }) => {
  const response = await request.get(`${apiBaseUrl}/posts/1`);
  const post = await response.json();

  expect(post.id).toBe(1);
  expect(post.userId).toBe(1);
  expect(post.title).toBeTruthy();
  expect(post.body).toBeTruthy();
});

test('GET response has a JSON content type', async ({ request }) => {
  const response = await request.get(`${apiBaseUrl}/posts/1`);
  const contentType = response.headers()['content-type'];

  expect(contentType).toContain('application/json');
});

test('GET request supports query parameters', async ({ request }) => {
  const response = await request.get(`${apiBaseUrl}/posts`, {
    params: {
      userId: 1,
    },
  });

  const posts = await response.json();

  expect(response.status()).toBe(200);
  expect(posts.length).toBe(10);
  expect(posts.every((post: { userId: number }) => post.userId === 1)).toBeTruthy();
});

test('POST request returns the submitted post data', async ({ request }) => {
  const newPost = {
    title: 'Playwright API Testing',
    body: 'Learning how to validate API responses.',
    userId: 1,
  };

  const response = await request.post(`${apiBaseUrl}/posts`, {
    data: newPost,
  });

  const createdPost = await response.json();

  expect(response.status()).toBe(201);
  expect(createdPost.title).toBe(newPost.title);
  expect(createdPost.body).toBe(newPost.body);
  expect(createdPost.userId).toBe(newPost.userId);
  expect(createdPost.id).toBeTruthy();
});

test('GET request for a missing post returns 404', async ({ request }) => {
  const response = await request.get(`${apiBaseUrl}/posts/9999`);

  expect(response.status()).toBe(404);
  expect(response.ok()).toBeFalsy();
});

test('GET response contains fields with the expected data types', async ({ request }) => {
  const response = await request.get(`${apiBaseUrl}/posts/1`);
  const post = await response.json();

  expect(typeof post.id).toBe('number');
  expect(typeof post.userId).toBe('number');
  expect(typeof post.title).toBe('string');
  expect(typeof post.body).toBe('string');
});

test('PUT request returns the updated post data', async ({ request }) => {
  const updatedPost = {
    id: 1,
    title: 'Updated Playwright API Testing',
    body: 'Learning how to test PUT requests.',
    userId: 1,
  };

  const response = await request.put(`${apiBaseUrl}/posts/1`, {
    data: updatedPost,
  });

  const returnedPost = await response.json();

  expect(response.status()).toBe(200);
  expect(returnedPost.id).toBe(updatedPost.id);
  expect(returnedPost.title).toBe(updatedPost.title);
  expect(returnedPost.body).toBe(updatedPost.body);
  expect(returnedPost.userId).toBe(updatedPost.userId);
});

test('PATCH request returns the partially updated post data', async ({ request }) => {
  const partialUpdate = {
    title: 'Partially Updated Playwright API Testing',
  };

  const response = await request.patch(`${apiBaseUrl}/posts/1`, {
    data: partialUpdate,
  });

  const returnedPost = await response.json();

  expect(response.status()).toBe(200);
  expect(returnedPost.id).toBe(1);
  expect(returnedPost.title).toBe(partialUpdate.title);
  expect(returnedPost.body).toBeTruthy();
  expect(returnedPost.userId).toBe(1);
});

test('DELETE request returns a successful response', async ({ request }) => {
  const response = await request.delete(`${apiBaseUrl}/posts/1`);

  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();
});
