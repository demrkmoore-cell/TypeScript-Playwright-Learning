import { test, expect } from '@playwright/test';

test('Navigate from homepage to documentation', async ({ page }) => {
  // 1. Open the Playwright homepage
  await page.goto('/');

  // 2. Locate the documentation link
  const documentationLink = page.getByRole('link', {
    name: 'Docs',
  });

  // 3. Verify the link is visible
  await expect(documentationLink).toBeVisible();

  // 4. Click the documentation link
  await documentationLink.click();

  // 5. Verify navigation succeeded
  await expect(page).toHaveURL(/.*docs/);

  // 6. Verify the documentation page loaded
  await expect(
    page.getByRole('heading', { name: /Playwright/ }).first()
  ).toBeVisible();
});
