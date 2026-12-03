import { test, expect } from '@playwright/test';

test('Browser back returns from documentation to homepage', async ({ page }) => {
  // 1. Open the Playwright homepage
  await page.goto('/');

  // 2. Navigate to documentation
  await page.getByRole('link', {
    name: 'Docs',
  }).click();

  // 3. Verify documentation opened
  await expect(page).toHaveURL(/.*docs/);

  // 4. Go back to the previous page
  await page.goBack();

  // 5. Verify the homepage returned
  await expect(page).toHaveURL('https://playwright.dev/');

  await expect(
    page.getByRole('heading', {
      name: /Playwright/,
    }).first()
  ).toBeVisible();
});
