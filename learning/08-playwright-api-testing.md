# Exercise 08: Playwright API Testing

## Goal

Learn how to use Playwright's built-in API request fixture to send HTTP requests and validate API responses.

## Concepts Covered

- Playwright's built-in `request` fixture
- HTTP GET requests
- HTTP POST requests
- Response status codes
- Response success indicators
- JSON response bodies
- Response headers
- Query parameters
- Negative API testing
- Response data-type validation

## API Used

This exercise uses JSONPlaceholder:

`https://jsonplaceholder.typicode.com`

JSONPlaceholder is a practice REST API that provides sample resources for testing and learning.

Its POST endpoint simulates resource creation. It returns a successful response but does not permanently save the submitted resource.

## GET Request Testing

The tests send GET requests to retrieve post data.

They verify:

- A successful request returns HTTP 200.
- The response contains the expected post ID and user ID.
- The title and body fields contain values.
- The response content type includes `application/json`.

## Query Parameter Testing

The exercise sends a GET request to `/posts` with the query parameter `userId=1`.

The test verifies:

- The response status is 200.
- Ten posts are returned.
- Every returned post has a `userId` of 1.

## POST Request Testing

The exercise sends a POST request to `/posts` with a sample title, body, and user ID.

The test verifies:

- The response status is 201.
- The returned title matches the submitted title.
- The returned body matches the submitted body.
- The returned user ID matches the submitted user ID.
- The response includes an ID.

## Negative API Testing

A request for a post that does not exist is sent to `/posts/9999`.

The test verifies:

- The API returns HTTP 404.
- The response is not considered successful.

This demonstrates the importance of checking how an API behaves when a requested resource is unavailable.

## Response Data-Type Validation

The exercise checks the types of the returned JSON fields:

- `id` is a number.
- `userId` is a number.
- `title` is a string.
- `body` is a string.

These assertions provide basic schema-style validation of the response structure and data types.

## Validation Results

- API tests: 7 passed.
- Complete project suite: 17 passed.
- TypeScript check: passed using `npm run typecheck`.

## Key Takeaways

- Playwright can test APIs without opening a browser page.
- The `request` fixture supports HTTP requests such as GET and POST.
- Status codes communicate the outcome of an API request.
- Response headers and JSON bodies should be validated.
- Query parameters can be used to filter API results.
- Negative tests verify expected behavior when resources are missing.
- Data-type assertions help validate the structure of API responses.
- API testing complements browser-based UI testing.
