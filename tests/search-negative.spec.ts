import { test, expect } from '@playwright/test';

test('Search displays a message when no results match', async ({ page }) => {
  // 1. Open the Playwright documentation
  await page.goto('/docs/intro');

  // 2. Open documentation search
  await page.getByRole('button', {
    name: 'Search (Control+k)',
  }).click();

  // 3. Enter a search term with no expected matches
  const searchBox = page.getByRole('searchbox', {
    name: 'Search',
  });

  await searchBox.fill('zzznomatch12345');

  // 4. Verify the no-results message
  await expect(
    page.getByText('No results found for "zzznomatch12345"')
  ).toBeVisible();
});
