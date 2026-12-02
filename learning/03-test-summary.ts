// Exercise 3: Building a QA test summary

// 1. Define the allowed test statuses
type TestStatus = 'passed' | 'failed' | 'skipped';

// 2. Define a test result with an optional error message
interface TestResult {
  testName: string;
  status: TestStatus;
  duration: number;
  errorMessage?: string;
}

// 3. Create sample QA test results
const results: TestResult[] = [
  {
    testName: 'Homepage loads',
    status: 'passed',
    duration: 1200,
  },
  {
    testName: 'Login validation',
    status: 'failed',
    duration: 850,
    errorMessage: 'Expected validation message was not displayed',
  },
  {
    testName: 'Password reset',
    status: 'skipped',
    duration: 0,
  },
  {
    testName: 'Product search',
    status: 'passed',
    duration: 950,
  },
];

// 4. Define the summary structure
interface TestSummary {
  total: number;
  passed: number;
  failed: number;
  skipped: number;
}

// 5. Calculate the test summary
function createTestSummary(testResults: TestResult[]): TestSummary {
  const summary: TestSummary = {
    total: testResults.length,
    passed: 0,
    failed: 0,
    skipped: 0,
  };

  for (const result of testResults) {
    summary[result.status]++;
  }

  return summary;
}

// 6. Display individual test results
for (const result of results) {
  console.log(`${result.testName} | ${result.status} | ${result.duration}ms`);

  if (result.errorMessage) {
    console.log(`Error: ${result.errorMessage}`);
  }
}

// 7. Display the final summary
const summary = createTestSummary(results);

console.log('\n--- QA Test Summary ---');
console.log(`Total: ${summary.total}`);
console.log(`Passed: ${summary.passed}`);
console.log(`Failed: ${summary.failed}`);
console.log(`Skipped: ${summary.skipped}`);
