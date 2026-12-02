import { test, expect } from '@playwright/test';

test('Search documentation for Locators', async ({ page }) => {
  // 1. Open the Playwright documentation
  await page.goto('/docs/intro');

  // 2. Open the documentation search
  await page.getByRole('button', {
    name: 'Search (Control+k)',
  }).click();

  // 3. Enter the search term
  const searchBox = page.getByRole('searchbox', {
    name: 'Search',
  });

  await searchBox.fill('locators');

  // 4. Select the Locators search result
  await page.getByRole('option', {
    name: 'Locators',
    exact: true,
  }).getByRole('link').click();

  // 5. Verify the Locators documentation opened
  await expect(page).toHaveURL(/.*docs.*locators/);

  await expect(
    page.getByRole('heading', {
      name: 'Locators',
      exact: true,
    })
  ).toBeVisible();
});
