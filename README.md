# TypeScript Playwright Learning

A hands-on learning project focused on building browser automation skills with TypeScript and Playwright.

## Technology

- TypeScript
- Playwright Test
- Node.js
- Chromium

## Project Structure

- tests/ — Playwright browser tests and custom fixtures
- learning/ — TypeScript exercises and Playwright learning documentation
- playwright.config.ts
- tsconfig.json
- package.json
- .gitignore

## Setup

Install dependencies:

    npm install

Install Chromium:

    npx playwright install chromium

## Run Tests

Run browser tests:

    npm test

Run tests with a visible browser:

    npm run test:headed

Check TypeScript:

    npm run typecheck

## Learning Exercises

| Exercise | Topic |
|---|---|
| 01 | TypeScript Basics |
| 02 | Test Results |
| 03 | Test Summary |
| 04 | Test Case Management |
| 05 | Test Suite Management |
| 06 | Playwright Debugging and Locator Inspection |
| 07 | Playwright Fixtures and Test Isolation |
| 08 | Playwright API Testing |
| 09 | Playwright API CRUD Testing |
| 10 | Playwright Network Interception and API Mocking |

See the `learning/` directory for exercise source files and documentation.

## Learning Progress

- [x] Initialize Node.js project
- [x] Install Playwright and TypeScript
- [x] Configure TypeScript
- [x] Configure Playwright
- [x] Create first browser test
- [x] Verify browser test execution
- [x] Verify TypeScript compilation
- [x] Complete TypeScript exercises 01–05
- [x] Practice Playwright CLI debugging and locator inspection
- [x] Improve homepage locator precision
- [x] Verify all five original browser tests pass
- [x] Create reusable Playwright custom fixture
- [x] Practice fixture setup and the `use()` lifecycle
- [x] Verify browser context and local storage isolation
- [x] Practice browser storage cleanup
- [x] Run fixture tests with two workers
- [x] Verify all 10 browser tests pass
- [x] Practice Playwright API testing with GET and POST requests
- [x] Validate API status codes, headers, and JSON responses
- [x] Test API query parameters and missing resources
- [x] Validate API response data types
- [x] Verify all 17 browser and API tests pass
- [x] Practice API CRUD operations with GET, POST, PUT, PATCH, and DELETE
- [x] Validate API responses for PUT, PATCH, and DELETE requests
- [x] Verify all 10 API tests pass
- [x] Practice network interception with `page.route()`
- [x] Mock successful API responses with `route.fulfill()`
- [x] Simulate HTTP 500 and 404 responses
- [x] Verify all 23 browser and API tests pass

## Learning Goals

- Understand TypeScript fundamentals
- Practice Playwright locators and assertions
- Build reliable browser automation tests
- Learn test organization and debugging
- Understand fixtures and test isolation
- Practice API testing and response validation
- Practice REST API CRUD operations and HTTP method validation
- Practice network interception and API response mocking
- Integrate automated tests with GitHub Actions

This repository documents hands-on learning and practical exercises.
