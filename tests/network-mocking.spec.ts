import { test, expect } from '@playwright/test';

test('intercepts an API request and returns mocked JSON', async ({ page }) => {
  const mockedResponse = {
    message: 'This response came from a mock API.',
  };

  await page.route('**/api/test', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockedResponse),
    });
  });

  await page.goto('/');

  const result = await page.evaluate(async () => {
    const response = await fetch('/api/test');

    return {
      status: response.status,
      data: await response.json(),
    };
  });

  expect(result.status).toBe(200);
  expect(result.data).toEqual(mockedResponse);
});

test('intercepts an API request and simulates a server error', async ({ page }) => {
  await page.route('**/api/error', async (route) => {
    await route.fulfill({
      status: 500,
      contentType: 'application/json',
      body: JSON.stringify({
        error: 'Internal Server Error',
      }),
    });
  });

  await page.goto('/');

  const result = await page.evaluate(async () => {
    const response = await fetch('/api/error');

    return {
      status: response.status,
      data: await response.json(),
    };
  });

  expect(result.status).toBe(500);
  expect(result.data.error).toBe('Internal Server Error');
});

test('intercepts an API request and simulates a not found response', async ({ page }) => {
  await page.route('**/api/missing', async (route) => {
    await route.fulfill({
      status: 404,
      contentType: 'application/json',
      body: JSON.stringify({
        error: 'Resource Not Found',
      }),
    });
  });

  await page.goto('/');

  const result = await page.evaluate(async () => {
    const response = await fetch('/api/missing');

    return {
      status: response.status,
      data: await response.json(),
    };
  });

  expect(result.status).toBe(404);
  expect(result.data.error).toBe('Resource Not Found');
});
