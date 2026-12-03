import { test, expect } from './fixtures';

test('Custom fixture opens the Playwright homepage', async ({ homePage }) => {
  await expect(homePage).toHaveTitle(/Playwright/);

  await expect(
    homePage.getByRole('heading', {
      level: 1,
      name: 'Playwright enables reliable web automation for testing, scripting, and AI agents.',
    })
  ).toBeVisible();
});

test('Custom fixture provides an independent homepage page', async ({ homePage }) => {
  await expect(homePage).toHaveURL('https://playwright.dev/');

  await expect(
    homePage.getByRole('link', {
      name: 'Docs',
    })
  ).toBeVisible();
});

test('A test can store browser data in its own context', async ({ homePage }) => {
  await homePage.evaluate(() => {
    localStorage.setItem('qa-isolation-check', 'test-data');
  });

  const storedValue = await homePage.evaluate(() => {
    return localStorage.getItem('qa-isolation-check');
  });

  expect(storedValue).toBe('test-data');
});

test('Browser data does not carry over into another test', async ({ homePage }) => {
  const storedValue = await homePage.evaluate(() => {
    return localStorage.getItem('qa-isolation-check');
  });

  expect(storedValue).toBeNull();
});

test('A test can clear its own browser storage', async ({ homePage }) => {
  await homePage.evaluate(() => {
    localStorage.setItem('qa-cleanup-check', 'temporary-data');
  });

  await homePage.evaluate(() => {
    localStorage.clear();
  });

  const storedValue = await homePage.evaluate(() => {
    return localStorage.getItem('qa-cleanup-check');
  });

  expect(storedValue).toBeNull();
});
