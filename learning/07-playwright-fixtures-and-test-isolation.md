# Exercise 07: Playwright Fixtures and Test Isolation

## Goal

Learn how Playwright fixtures provide reusable test setup and how browser contexts help keep tests independent.

## Concepts Covered

- Built-in Playwright fixtures
- Custom fixtures with `base.extend()`
- Reusable browser-page setup
- Fixture setup and the `use()` lifecycle
- Browser context isolation
- Local storage setup, verification, and cleanup
- Running tests with multiple workers

## Built-in Fixtures

Playwright provides fixtures such as:

- `browser`: the browser instance.
- `context`: an isolated browser context.
- `page`: a page within a browser context.

Tests request the fixtures they need through their test function parameters.

## Creating a Custom Fixture

The project defines a reusable `homePage` fixture in `tests/fixtures.ts`.

The custom fixture:

1. Receives Playwright's built-in `page` fixture.
2. Navigates to the homepage.
3. Makes the page available to the test through `use(page)`.

This avoids repeating the same homepage navigation setup in every test.

## Test Isolation

Each test receives its own isolated browser context by default.

The exercise verifies this behavior using local storage:

- One test writes a value to local storage and reads it back.
- Another test checks that the value is absent in its own context.

This demonstrates that browser storage from one test does not carry over into another test.

## Browser Storage Cleanup

A separate test:

1. Writes temporary data to local storage.
2. Calls `localStorage.clear()`.
3. Verifies that the stored value is no longer present.

## Parallel Execution

The first four fixture tests were also run with two workers:

`npx playwright test tests/fixtures.spec.ts --workers=2`

All four passed.

## Validation Results

- Fixture tests: 5 passed.
- Complete project suite: 10 passed.
- TypeScript check: passed using `npm run typecheck`.

## Key Takeaways

- Built-in fixtures provide browser resources to tests.
- Custom fixtures make common setup reusable.
- Browser contexts help isolate cookies, local storage, and other browser state.
- Tests should verify expected behavior and cleanup.
- Parallel execution can help reveal unwanted dependencies between tests.
