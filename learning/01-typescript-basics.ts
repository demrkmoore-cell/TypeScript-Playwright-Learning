// Exercise 1: TypeScript fundamentals for QA automation

// 1. Variables and data types
const testName: string = 'Homepage loads successfully';
const expectedStatus: number = 200;
const testPassed: boolean = true;

// 2. Interface for reusable test data
interface TestUser {
  username: string;
  email: string;
  active: boolean;
}

// 3. Create a typed test user
const testUser: TestUser = {
  username: 'qa_tester',
  email: 'qa@example.com',
  active: true,
};

// 4. Function with typed parameters and return value
function createTestSummary(
  name: string,
  status: number,
  passed: boolean
): string {
  return `${name} | Status: ${status} | Passed: ${passed}`;
}

// 5. Display the test data
console.log(createTestSummary(
  testName,
  expectedStatus,
  testPassed
));

console.log(`Test user: ${testUser.username}`);
