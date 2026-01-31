# SwiftTranslator Test Automation Suite

This project contains an automated test suite developed for the **SwiftTranslator Singlish to Sinhala translation web application** using **Playwright**.

## Project Overview

The objective of this test suite is to validate the functional behavior and UI functionality of the SwiftTranslator system through automated testing.

The test suite includes:
- **24 positive functional test scenarios**
- **10 negative functional test scenarios**
- **1 UI-related test scenario**

## Prerequisites

Before running the tests, ensure the following are installed:
- Node.js (version 16 or higher)
- npm (included with Node.js)

## Installation

### Step 1: Clone or Download the Project

If the project is available as a Git repository:

```bash
git clone <repository-url>
cd IT23159594
```

If provided as a ZIP file, extract it and open the project folder using VS Code.

### Step 2: Install Dependencies

Run the following command in the project root directory:

```bash
npm install
```

### Step 3: Install Playwright Browsers

After installing dependencies, install the required browser:

```bash
npx playwright install chromium
```

## Project Structure

```
IT23159594_Playwright
├── node_modules
├── test-results
├── tests
│   └── translator.spec.js
├── package.json
├── package-lock.json
├── playwright.config.js
├── README.md
```

## Running the Tests

### Run All Tests

```bash
npm test
```

### Run Tests in Headed Mode (Visible Browser)

```bash
npm run test:headed
```

### Run Tests Using UI Mode

```bash
npm run test:ui
```

### Run Tests in Debug Mode

```bash
npm run test:debug
```

### View Test Report

```bash
npm run report
```

## Test Coverage

### Positive Functional Tests (24 Scenarios)

The test suite validates:
- Sentence structures (simple, compound, and complex)
- Question forms
- Command forms
- Past, present, and future tense variations
- Negative sentence structures
- Greetings and common expressions
- Mixed Singlish and English usage
- Punctuation handling
- Numbers and currency formats

### Negative Functional Tests (10 Scenarios)

These tests focus on system robustness, including:
- Missing spaces between words
- Multiple consecutive spaces
- Line breaks within input
- Informal or slang expressions
- Incorrect formatting
- Abbreviations and technical terms
- Typographical errors

### UI Test Scenario (1)

- Validates real-time Sinhala output updates while typing
- Ensures the UI updates dynamically without page refresh

## Test Data

All test cases are maintained in the Excel file:

```
Test Cases final.xlsx
```

Each test case includes:
- Test Case ID
- Test Case Name
- Input text
- Expected output
- Test category and grammar focus

## Configuration

Test configuration settings are defined in `playwright.config.js`:
- Default timeout: 60 seconds
- Expect timeout: 10 seconds
- Retries: 0
- Workers: 1 (sequential execution)

## Troubleshooting

### Test Failures

1. Ensure a stable internet connection
2. Verify selectors if the website UI changes
3. Increase timeout values if necessary

### Installation Issues

Check Node.js version:
```bash
node --version
```

Clear npm cache if required:
```bash
npm cache clean --force
npm install
```

### Browser Issues

If Playwright browsers fail to install or run:
```bash
npx playwright install --force chromium
```

## Test Results

Test results are stored in the `test-results/` directory:
- HTML report
- JSON test results
- Screenshots and videos (captured on failure only)

## Notes

- Tests are executed sequentially to avoid conflicts
- Screenshots and videos are recorded only when a test fails
- The base URL and timeouts are configured in `playwright.config.js`

## License

This project is developed for **educational purposes** as part of the  
**IT3040 – Integrated Project Management (ITPM)** module.

## Author

Dileesha Ranadewa
Student ID:IT23159594  
BSc (Hons) in Information Technology – Year 3 Undergraduate
