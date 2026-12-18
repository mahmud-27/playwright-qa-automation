# Playwright QA Automation

A professional end-to-end test automation project built with Playwright and TypeScript to demonstrate reliable, maintainable web application testing practices.

## Author
MD Alim — QA Automation Engineer (Java, Selenium, Cucumber, Playwright, TypeScript)
LinkedIn: https://www.linkedin.com/in/md-alim/
Status: Active portfolio project, updated December 2026. UI testing only for now; API tests are on the roadmap.

## What It Tests

- Page navigation and title validation
- Links and heading visibility
- TodoMVC task creation using accessible locators
- Cross-browser behavior across Chromium, Firefox, and WebKit
- Completing, filtering, and clearing todos with getByRole and getByLabel locators

## Tech Stack

- **Playwright** - End-to-end browser automation and testing
- **TypeScript** - Type-safe test development
- **GitHub Copilot** - AI-assisted test creation and maintenance
- **GitHub Actions** - Continuous integration and automated test execution

## Installation

### Prerequisites

- Node.js 22 or later
- npm

### Setup

```bash
npm install
npx playwright install
```

## Running Tests

Run the complete test suite:

```bash
npx playwright test
```

Run tests in Chromium:

```bash
npx playwright test --project=chromium
```

Run a specific test file:

```bash
npx playwright test tests/first-test.spec.ts
```

Open the HTML test report:

```bash
npx playwright show-report
```

## Project Structure

```text
playwright-qa/
├── tests/
│   ├── example.spec.ts       # Playwright documentation smoke tests
│   ├── locators.spec.ts      # Role and label locator tests
│   └── first-test.spec.ts    # TodoMVC task creation test
├── playwright.config.ts      # Playwright projects and test settings
├── package.json              # Project dependencies and metadata
├── playwright-report/        # Generated HTML test reports
└── test-results/             # Test execution artifacts
```

## Learning Resources

- Prior Playwright practice: https://github.com/mahmud-27/Playwright_JavaScript — LinkedIn Learning exercise files used as reference while building this portfolio.

## Roadmap

- Add reusable page objects and test utilities
- Expand test coverage for forms, filtering, authentication, and responsive layouts
- Add mobile browser projects and accessibility checks
- Configure GitHub Actions for pull requests and scheduled runs
- Integrate screenshots, traces, and automatic failure diagnostics
- Publish test reports and trend metrics
- Add Claude Code with Playwright MCP for AI-assisted test generation and failure analysis
