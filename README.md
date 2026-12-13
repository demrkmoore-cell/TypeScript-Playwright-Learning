# TypeScript Playwright Learning

A practical TypeScript and Playwright test automation project demonstrating browser UI testing, REST API testing, reusable fixtures, CRUD validation, network interception and response mocking, TypeScript type checking, Dockerized test execution, and GitHub Actions CI. The repository also documents the exercises used to build and verify those skills.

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
- [x] Create Docker image using the official Playwright container
- [x] Run TypeScript type-checking inside Docker
- [x] Execute all 23 existing Playwright tests inside Docker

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
- Containerize Playwright test execution with Docker

This repository documents hands-on learning and practical exercises.

## Continuous Integration

GitHub Actions runs the TypeScript type check and Playwright test suite on pushes and pull requests targeting `main`, with a manual workflow-dispatch option. The [GitHub Actions page](https://github.com/demrkmoore-cell/TypeScript-Playwright-Learning/actions) shows the current run history and logs.

## Docker Test Execution

This project supports running the existing TypeScript and Playwright test suite inside a Docker container using the official Microsoft Playwright image.

### Build the Docker image

    sudo docker build -t typescript-playwright-learning:1.0 .

### Run TypeScript type-checking

    sudo docker run --rm typescript-playwright-learning:1.0 npm run typecheck

### Run Playwright tests

    sudo docker run --rm typescript-playwright-learning:1.0

The Docker image uses Playwright version 1.65.2 with its matching browser environment. Dependencies are installed with `npm ci` using the project lockfile.

### Docker Files

- Dockerfile — Defines the Playwright test execution environment.
- .dockerignore — Excludes unnecessary files from the Docker build context.

### Verified Docker Results

- Docker image built successfully.
- TypeScript type-check completed successfully inside the container.
- All 23 existing Playwright tests passed inside the container.
