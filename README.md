# Playwright QA Automation

[![Playwright Tests](https://github.com/mahmud-27/playwright-qa-automation/actions/workflows/playwright.yml/badge.svg)](https://github.com/mahmud-27/playwright-qa-automation/actions/workflows/playwright.yml)

Playwright + TypeScript UI and API test automation portfolio by MD Alim.

Author: MD Alim — QA Automation Engineer
LinkedIn: https://www.linkedin.com/in/md-alim/
Status: Active portfolio project, updated December 23, 2026. 45 tests (31 UI + 14 API), including data-driven login, checkout, and sort tests, with cross-browser and mobile testing in GitHub Actions. Data-driven breakdown: login 4, checkout 3, sort 4.

## What It Tests

### UI Tests (31 tests)

TodoMVC (https://demo.playwright.dev/todomvc/) — 5 tests
- Add a todo with accessible locators
- Complete one todo and filter to active
- Mark all complete and clear completed
- Page Object Model tests for add/complete and filtering

SauceDemo (https://www.saucedemo.com/) — 26 tests
- Login (4): valid login reaches Products page with toHaveValue assertions; wrong password, locked out user, and empty username validation errors
- Cart (3): add one item to cart, remove item, add multiple items with correct badge count
- Checkout (2): complete checkout flow to "Thank you for your order!" and empty first name error
- Logout (1): logout returns to login page
- Menu (2): menu navigation links and All Items return to products
- Products (3): product sorting, product detail, and add to cart from product detail
- Data-driven (11): login, checkout, and sort scenarios driven by external test data in the `test-data/` folder (`users.ts`, `checkout-data.ts`, and `sort-options.ts`)

Total UI: 31 tests.

### API Tests (14 tests)

JSONPlaceholder (https://jsonplaceholder.typicode.com/) — 14 tests
- api-posts.spec.ts (8 tests): GET posts list, GET single post, POST create post, GET non-existent post returns 404, and other posts API checks
- api-users.spec.ts (3 tests): GET all users (count 10), GET user posts, and GET user todos with completed status check
- api-comments.spec.ts (3 tests): comments API tests

Total API: 14 tests.

Total: 45 tests (31 UI + 14 API) passing. Cross-browser UI testing on Chromium, Firefox, and WebKit, plus mobile testing on Mobile Chrome and Mobile Safari in CI.

## Test Results

Latest run: December 23, 2026 — GitHub Actions parallel CI matrix (5 projects), all passed.

- Total: 45 tests (31 UI + 14 API)
- Chromium: 31 UI tests passed
- Firefox: 31 UI tests passed
- WebKit: 31 UI tests passed
- Mobile Chrome: 45 tests passed
- Mobile Safari: 45 tests passed
- Screenshot, video, and trace captured on failure
- UI: 31 tests
- API: 14 tests
- Command: `npx playwright test`

## Tech Stack

- Playwright
- TypeScript
- Data-driven testing with external test data
- GitHub Copilot
- GitHub Actions

## Prerequisites

- Node.js 22 or later (Node 22+)
- npm

## Setup

```bash
npm install
npx playwright install
```

## Running Tests

```bash
# Run all tests (all configured browsers)
npx playwright test

# Run Chromium only
npx playwright test --project=chromium

# Run API tests only
npx playwright test tests/api

# Run UI tests only
npx playwright test tests/ui
```

## Project Structure

```text
playwright-qa-automation/
|-- pages/                  # Page Object Model classes (4 files)
|   |-- TodoPage.ts
|   |-- SauceLoginPage.ts
|   |-- SauceInventoryPage.ts
|   `-- SauceCartPage.ts
|-- test-data/              # External test data for data-driven tests (3 files)
|   |-- users.ts
|   |-- checkout-data.ts
|   `-- sort-options.ts
|-- tests/
|   |-- ui/                 # UI tests (12 files)
|   |   |-- saucedemo-cart.spec.ts
|   |   |-- saucedemo-checkout-data-driven.spec.ts
|   |   |-- saucedemo-checkout.spec.ts
|   |   |-- saucedemo-login-data-driven.spec.ts
|   |   |-- saucedemo-login.spec.ts
|   |   |-- saucedemo-logout.spec.ts
|   |   |-- saucedemo-menu.spec.ts
|   |   |-- saucedemo-products.spec.ts
|   |   |-- saucedemo-sort-data-driven.spec.ts
|   |   |-- todomvc-add-todo.spec.ts
|   |   |-- todomvc-locators.spec.ts
|   |   `-- todomvc-pom.spec.ts
|   `-- api/                # API tests (3 files)
|       |-- api-posts.spec.ts
|       |-- api-users.spec.ts
|       `-- api-comments.spec.ts
|-- playwright.config.ts
`-- package.json
```

- `pages/` — 4 files: TodoPage, SauceLoginPage, SauceInventoryPage, SauceCartPage
- `test-data/` — 3 files: users.ts, checkout-data.ts, and sort-options.ts for data-driven login, checkout, and sort tests
- `tests/ui/` — 12 files: 3 TodoMVC files and 9 SauceDemo files (login, cart, checkout, logout, menu, products, and data-driven login, checkout, and sort)
- `tests/api/` — 3 files: api-posts.spec.ts, api-users.spec.ts, and api-comments.spec.ts

## Learning Resources

This project builds on my earlier Playwright learning repository: https://github.com/mahmud-27/playwright-learning

## Roadmap

- Authentication reuse with storage state and credentials via .env
- Claude Code MCP
- Accessibility testing
