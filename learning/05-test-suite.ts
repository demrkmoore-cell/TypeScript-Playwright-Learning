// Exercise 5: Managing a collection of QA test cases

type TestStatus = 'passed' | 'failed' | 'skipped';

class QATestCase {
  constructor(
    public testName: string,
    public expectedResult: string,
    public actualResult: string,
    public status: TestStatus
  ) {}

  resultsMatch(): boolean {
    return this.expectedResult === this.actualResult;
  }

  getFinalStatus(): TestStatus {
    if (this.status === 'skipped') {
      return 'skipped';
    }

    return this.resultsMatch() ? 'passed' : 'failed';
  }
}

// 1. Create a collection of test cases
const testCases: QATestCase[] = [
  new QATestCase(
    'Login validation',
    'Error message displayed',
    'Error message displayed',
    'passed'
  ),
  new QATestCase(
    'Checkout validation',
    'Order confirmation displayed',
    'Payment error displayed',
    'passed'
  ),
  new QATestCase(
    'Password reset',
    'Reset email sent',
    'Not executed',
    'skipped'
  ),
  new QATestCase(
    'Product search',
    'Products displayed',
    'Products displayed',
    'passed'
  ),
];

// 2. Initialize test counters
let passed = 0;
let failed = 0;
let skipped = 0;

// 3. Evaluate every test case
for (const testCase of testCases) {
  const finalStatus = testCase.getFinalStatus();

  console.log(`${testCase.testName} | ${finalStatus}`);

  if (finalStatus === 'passed') {
    passed++;
  } else if (finalStatus === 'failed') {
    failed++;
  } else {
    skipped++;
  }
}

// 4. Display the test suite summary
console.log('\n--- Test Suite Summary ---');
console.log(`Total: ${testCases.length}`);
console.log(`Passed: ${passed}`);
console.log(`Failed: ${failed}`);
console.log(`Skipped: ${skipped}`);
