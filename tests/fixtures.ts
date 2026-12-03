import { test as base, expect } from '@playwright/test';
import type { Page } from '@playwright/test';

type TestFixtures = {
  homePage: Page;
};

export const test = base.extend<TestFixtures>({
  homePage: async ({ page }, use) => {
    await page.goto('/');
    await use(page);
  },
});

export { expect };
