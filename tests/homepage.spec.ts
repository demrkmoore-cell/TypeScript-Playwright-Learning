import { test, expect } from '@playwright/test';

test('Playwright homepage loads successfully', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/Playwright/);

  const heading = page.getByRole('heading', {
    name: /Playwright/,
  });

  await expect(heading.first()).toBeVisible();
});
