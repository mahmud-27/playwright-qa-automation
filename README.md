# Playwright QA Automation

[![Playwright Tests](https://github.com/mahmud-27/playwright-qa-automation/actions/workflows/playwright.yml/badge.svg)](https://github.com/mahmud-27/playwright-qa-automation/actions/workflows/playwright.yml)

Playwright + TypeScript end-to-end UI test automation portfolio by MD Alim.

Author: MD Alim — QA Automation Engineer
LinkedIn: https://www.linkedin.com/in/md-alim/
Status: Active portfolio project, updated December 2026. UI testing only for now; API tests are on the roadmap.

## What It Tests

TodoMVC (https://demo.playwright.dev/todomvc/)
- Add a todo with accessible locators
- Complete one todo and filter to active
- Mark all complete and clear completed
- Page Object Model tests for add/complete and filtering

SauceDemo (https://www.saucedemo.com/)
- Valid login reaches Products page, with toHaveValue assertions
- Wrong password, locked out user, and empty username validation errors
- Add one item to cart, remove item, add multiple items with correct badge count
- Complete checkout flow to "Thank you for your order!" and empty first name error
- Logout returns to login page
- Menu navigation links and All Items return to products

Total: 17 tests passing in Chromium. Cross-browser projects configured for Chromium, Firefox, and WebKit.

## Test Results

Latest local run: December 21, 2026
- Chromium: 17 passed, 0 failed, 0 flaky, 0 skipped (5.4s)
- TodoMVC: 5 tests
- SauceDemo: 12 tests (login 4, cart 3, checkout 2, logout 1, menu 2)
- Command: npx playwright test --project=chromium

## Tech Stack

- Playwright
- TypeScript
- GitHub Copilot
- GitHub Actions

## Prerequisites

- Node.js 22 or later
- npm

## Setup

```powershell
npm install
npx playwright install
```

## Running Tests

```powershell
npx playwright test --project=chromium
npx playwright test tests/saucedemo-login.spec.ts --project=chromium
npx playwright show-report
```

## Project Structure

```
playwright-qa-automation/
  pages/
    todomvc-page.ts
    saucedemo-login-page.ts
    saucedemo-inventory-page.ts
    saucedemo-checkout-page.ts
  tests/
    todomvc-add-todo.spec.ts
    todomvc-locators.spec.ts
    todomvc-pom.spec.ts
    saucedemo-login.spec.ts
    saucedemo-cart.spec.ts
    saucedemo-checkout.spec.ts
    saucedemo-logout.spec.ts
    saucedemo-menu.spec.ts
  .github/workflows/playwright.yml
  playwright.config.ts
  package.json
  README.md
```

## Learning Resources

Prior Playwright practice: https://github.com/mahmud-27/Playwright_JavaScript

## Roadmap

- Add API tests with Playwright request fixture
- Add storage state login reuse and .env configuration
- Expand test data and sorting/product detail coverage
- Add Claude Code with Playwright MCP for AI-assisted test generation and failure analysis
- Accessibility checks and mobile projects
