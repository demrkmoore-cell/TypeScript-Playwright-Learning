// Exercise 2: Type-safe QA test results

// 1. Define allowed test statuses
type TestStatus = 'passed' | 'failed' | 'skipped';

// 2. Define a test result interface
interface TestResult {
  testName: string;
  status: TestStatus;
  duration: number;
}

// 3. Create test results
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
  },
  {
    testName: 'Password reset',
    status: 'skipped',
    duration: 0,
  },
];

// 4. Create a reusable reporting function
function displayResults(testResults: TestResult[]): void {
  for (const result of testResults) {
    console.log(
      `${result.testName} | ${result.status} | ${result.duration}ms`
    );
  }
}

// 5. Execute the report
displayResults(results);
