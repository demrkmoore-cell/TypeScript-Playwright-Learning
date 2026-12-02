// Exercise 4: Modeling a QA test case with a class

// 1. Define the allowed test statuses
type TestStatus = 'passed' | 'failed' | 'skipped';

// 2. Create a class to represent a QA test case
class QATestCase {
  testName: string;
  expectedResult: string;
  actualResult: string;
  status: TestStatus;

  // 3. Initialize the test case
  constructor(
    testName: string,
    expectedResult: string,
    actualResult: string,
    status: TestStatus
  ) {
    this.testName = testName;
    this.expectedResult = expectedResult;
    this.actualResult = actualResult;
    this.status = status;
  }

  // 4. Display the test case result
  displayResult(): string {
    return `${this.testName} | ${this.status}`;
  }

  // 5. Compare expected and actual results
  resultsMatch(): boolean {
    return this.expectedResult === this.actualResult;
  }
}

// 6. Create two QA test cases
const loginTest = new QATestCase(
  'Login validation',
  'Error message displayed',
  'Error message displayed',
  'passed'
);

const checkoutTest = new QATestCase(
  'Checkout validation',
  'Order confirmation displayed',
  'Payment error displayed',
  'failed'
);

// 7. Display results
console.log(loginTest.displayResult());
console.log(`Results match: ${loginTest.resultsMatch()}`);

console.log(checkoutTest.displayResult());
console.log(`Results match: ${checkoutTest.resultsMatch()}`);
