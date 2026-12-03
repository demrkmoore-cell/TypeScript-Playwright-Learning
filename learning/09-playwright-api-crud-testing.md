# Exercise 09: Playwright API CRUD Testing

## Goal

Learn how to test common API operations using Playwright's built-in API request fixture.

## Concepts Covered

- HTTP GET requests
- HTTP POST requests
- HTTP PUT requests
- HTTP PATCH requests
- HTTP DELETE requests
- CRUD operations
- Response status-code validation
- Response JSON validation
- Complete resource updates
- Partial resource updates
- API deletion responses

## API Used

This exercise uses JSONPlaceholder:

`https://jsonplaceholder.typicode.com`

JSONPlaceholder is a practice REST API that provides sample resources for testing and learning.

Its write operations simulate resource creation, updates, and deletion. The responses support testing, but changes are not permanently saved.

## CRUD Operations

CRUD stands for:

- Create
- Read
- Update
- Delete

These operations are commonly associated with API methods:

| Operation | HTTP Method | Purpose |
|---|---|---|
| Create | POST | Submit a new resource |
| Read | GET | Retrieve a resource |
| Update | PUT | Replace a resource representation |
| Update | PATCH | Modify selected resource fields |
| Delete | DELETE | Request resource deletion |

## PUT Request Testing

The exercise sends a PUT request to `/posts/1` with a complete post representation.

The test verifies:

- The response status is 200.
- The returned post ID matches the submitted ID.
- The returned title matches the submitted title.
- The returned body matches the submitted body.
- The returned user ID matches the submitted user ID.

## PATCH Request Testing

The exercise sends a PATCH request to `/posts/1` with an updated title.

The test verifies:

- The response status is 200.
- The returned post ID is correct.
- The returned title matches the submitted title.
- The body and user ID are present in the response.

These assertions validate the returned representation. They do not prove that JSONPlaceholder permanently retained the changes.

## DELETE Request Testing

The exercise sends a DELETE request to `/posts/1`.

The test verifies:

- The response status is 200.
- The response is considered successful.

JSONPlaceholder simulates the deletion response without permanently removing the resource.

## Validation Results

- API tests: 10 passed.
- Includes GET, POST, PUT, PATCH, and DELETE coverage.
- Complete project suite and TypeScript checks are verified separately.

## Key Takeaways

- CRUD operations are fundamental to working with REST APIs.
- GET retrieves resources.
- POST submits new resources.
- PUT sends a complete resource representation.
- PATCH sends selected fields for an update.
- DELETE requests resource removal.
- Status codes and response data should be validated.
- Simulated API responses are not proof of persistent database changes.
- Playwright can test API behavior without opening a browser page.
