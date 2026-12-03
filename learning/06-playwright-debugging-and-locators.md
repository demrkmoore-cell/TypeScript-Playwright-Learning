# Exercise 6: Playwright Debugging and Locator Inspection

## Objective

Practice interactive browser debugging, inspect page elements, understand
accessible locators, and diagnose locator problems using Playwright.

## 1. Start a Debugging Session

Run a specific test with the CLI debugger:

    npx playwright test tests/homepage.spec.ts --debug=cli

The terminal displays a session ID.

Keep this terminal running while the test is paused.

## 2. Attach the Playwright CLI

In a second terminal, attach using the session ID:

    npx --yes @playwright/cli attach SESSION_ID

Replace SESSION_ID with the ID displayed by the test runner.

## 3. Step Through Test Execution

Useful CLI commands:

    npx --yes @playwright/cli -s=SESSION_ID step-over

    npx --yes @playwright/cli -s=SESSION_ID resume

- step-over executes the current statement and advances.
- resume continues test execution.
- snapshot captures the page's accessible structure.

## 4. Inspect the Page

Capture an accessibility snapshot:

    npx --yes @playwright/cli -s=SESSION_ID snapshot

Look for:

- Element roles
- Accessible names
- Heading levels
- Links and buttons
- Element references

Example heading:

    heading "Playwright enables reliable web automation..." [level=1]

A level-one heading identifies the page's primary heading.

## 5. Understand Locator Strategies

CSS locator:

    page.locator('h1')

Role-based locator:

    page.getByRole('heading', {
      level: 1,
      name: 'Playwright enables reliable web automation for testing, scripting, and AI agents.',
    });

Role-based locators communicate the element's meaning and accessible name.

Prefer locators that identify elements the way users perceive them.

## 6. Avoid Unnecessarily Broad Locators

Example:

    page.getByRole('heading', {
      name: /Playwright/,
    });

This can match multiple headings containing the word Playwright.

Using:

    heading.first()

may make an ambiguous locator pass without proving that the intended
heading was selected.

Improve locator precision by considering:

- Role
- Accessible name
- Heading level
- Uniqueness

## 7. Generate a Locator

The CLI can generate a locator from a unique CSS selector:

    npx --yes @playwright/cli -s=SESSION_ID generate-locator "h1"

Example result:

    locator('h1')

Snapshot references may not remain available to the locator generator.
If a reference cannot be resolved, capture a fresh snapshot or use a
unique selector.

## 8. Use page.pause() for Interactive Debugging

Temporarily insert:

    await page.pause();

Place it before the assertion or action you want to investigate.

Remove it after debugging. Do not leave debugging pauses in permanent tests.

## 9. Validate Changes

After changing a locator, validate TypeScript:

    npm run typecheck

Run the complete Playwright test suite:

    npx playwright test

Confirm that existing tests still pass.

## 10. Key QA Lessons

- A passing test does not automatically mean the locator is precise.
- Broad locators can match unintended elements.
- Accessible roles and names make tests easier to understand.
- Interactive debugging helps identify where execution pauses.
- Snapshots expose page structure without relying only on screenshots.
- Remove temporary debugging code and artifacts after an exercise.
- Always rerun the full suite after changing permanent test code.

## Exercise 6 Results

- [x] Started an interactive debugging session.
- [x] Attached the Playwright CLI to a running test.
- [x] Stepped through test execution.
- [x] Captured and inspected an accessibility snapshot.
- [x] Generated a CSS locator.
- [x] Identified ambiguity in a broad role-based locator.
- [x] Improved the locator using role, heading level, and accessible name.
- [x] Removed the temporary debugging pause.
- [x] Verified TypeScript compilation.
- [x] Verified all five Playwright tests passed.
- [x] Removed temporary CLI artifacts.
