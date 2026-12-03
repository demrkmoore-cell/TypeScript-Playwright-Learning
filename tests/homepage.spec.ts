import { test, expect } from '@playwright/test';

test('Playwright homepage loads successfully', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/Playwright/);

  const heading = page.getByRole('heading', {
    level: 1,
    name: 'Playwright enables reliable web automation for testing, scripting, and AI agents.',
  });

  await expect(heading).toBeVisible();
});
