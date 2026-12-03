# Exercise 10: Playwright Network Interception and API Mocking

## Goal

Learn how to intercept browser network requests and provide controlled API responses using Playwright.

## Concepts Covered

- Network interception
- page.route()
- route.fulfill()
- Mocked JSON responses
- HTTP status-code validation
- Simulating server errors
- Simulating missing resources
- Browser-side fetch() requests

## Network Interception

Playwright provides page.route() to intercept network requests that match a specified URL pattern.

The route handler intercepts matching requests. route.fulfill() supplies a controlled response instead of allowing the request to reach a real API endpoint.

## Mocked Response Scenarios

| Scenario | HTTP Status | Expected Result |
|---|---:|---|
| Successful API response | 200 | Mocked JSON is returned |
| Internal server error | 500 | Error response is returned |
| Resource not found | 404 | Not-found response is returned |

## Browser-Side Requests

The tests use page.evaluate() to execute fetch() inside the browser page.

Each test checks the response status and JSON data returned by the intercepted request.

An important distinction is that fetch() normally resolves when the server returns HTTP 404 or 500. These are HTTP error responses, not necessarily network-level failures.

The test must inspect the response status to determine whether the request succeeded.

## Validation Results

- Network-mocking tests: 3 passed.
- Successful response: HTTP 200.
- Server error: HTTP 500.
- Missing resource: HTTP 404.
- Full project test suite: 23 passed.
- TypeScript type checking: passed.

## Key Takeaways

- page.route() allows tests to intercept matching browser requests.
- route.fulfill() provides controlled responses without depending on a live API.
- Mocking makes it possible to test different response scenarios consistently.
- HTTP status codes communicate different outcomes.
- A 404 or 500 response does not automatically cause fetch() to reject.
- Assertions should validate both response status and returned data.
- Network mocking helps isolate tests from external API availability.
