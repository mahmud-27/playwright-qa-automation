# Playwright QA Automation

[![Playwright Tests](https://github.com/mahmud-27/playwright-qa-automation/actions/workflows/playwright.yml/badge.svg)](https://github.com/mahmud-27/playwright-qa-automation/actions/workflows/playwright.yml)

Playwright + TypeScript UI and API test automation portfolio by MD Alim.

Author: MD Alim — QA Automation Engineer
LinkedIn: https://www.linkedin.com/in/md-alim/
Status: Active portfolio project, updated December 23, 2026. 34 tests (20 UI + 14 API), with cross-browser and mobile testing in GitHub Actions.

## What It Tests

### UI Tests (20 tests)

TodoMVC (https://demo.playwright.dev/todomvc/) — 5 tests
- Add a todo with accessible locators
- Complete one todo and filter to active
- Mark all complete and clear completed
- Page Object Model tests for add/complete and filtering

SauceDemo (https://www.saucedemo.com/) — 15 tests
- Login (4): valid login reaches Products page with toHaveValue assertions; wrong password, locked out user, and empty username validation errors
- Cart (3): add one item to cart, remove item, add multiple items with correct badge count
- Checkout (2): complete checkout flow to "Thank you for your order!" and empty first name error
- Logout (1): logout returns to login page
- Menu (2): menu navigation links and All Items return to products
- Products (3): product sorting, product detail, and add to cart from product detail

Total UI: 20 tests.

### API Tests (14 tests)

JSONPlaceholder (https://jsonplaceholder.typicode.com/) — 14 tests
- api-posts.spec.ts (8 tests): GET posts list, GET single post, POST create post, GET non-existent post returns 404, PUT update post, DELETE post, GET post comments, and GET the post's user
- api-users.spec.ts (3 tests): GET all users (count 10), GET user posts, and GET user todos with completed todos verified
- api-comments.spec.ts (3 tests): comments API tests

Total API: 14 tests.

Total: 34 tests (20 UI + 14 API) passing. Cross-browser UI testing on Chromium, Firefox, and WebKit (20 UI tests each), plus Mobile Chrome (34 tests) and Mobile Safari (34 tests). Screenshot, video, and trace are captured on failure. GitHub Actions runs a parallel CI matrix of 5 projects: chromium, firefox, webkit, Mobile Chrome, and Mobile Safari.

## Test Results

Latest run: December 23, 2026 — GitHub Actions parallel CI matrix (5 projects), all passed.
- Total: 34 tests (20 UI + 14 API)
- Chromium: 20 UI tests passed
- Firefox: 20 UI tests passed
- WebKit: 20 UI tests passed
- Mobile Chrome: 34 tests passed
- Mobile Safari: 34 tests passed
- Screenshot, video, and trace captured on failure
- UI: 20 tests
- API: 14 tests
- Command: `npx playwright test`

## Tech Stack
- Playwright
- TypeScript
- GitHub Copilot
- GitHub Actions

## Prerequisites
- Node.js 22 or later (Node 22+)
- npm

## Setup
```powershell
npm install
npx playwright install
```

## Running Tests
```powershell
# Run all tests (all configured browsers)
npx playwright test

# Run Chromium only
npx playwright test --project=chromium

# Run cross-browser UI projects
npx playwright test --project=chromium --project=firefox --project=webkit

# Run mobile projects
npx playwright test --project="Mobile Chrome" --project="Mobile Safari"

# Run a single UI test file
npx playwright test tests/ui/saucedemo-login.spec.ts --project=chromium

# Run a single API test file
npx playwright test tests/api/api-posts.spec.ts --project=chromium

# Headed mode (see the browser)
npx playwright test --headed

# Interactive UI mode
npx playwright test --ui

# View HTML report
npx playwright show-report
```

## Project Structure
```text
playwright-qa-automation/
|-- pages/                  # Page Object Model classes (4 files)
|   |-- TodoPage.ts
|   |-- SauceLoginPage.ts
|   |-- SauceInventoryPage.ts
|   `-- SauceCartPage.ts
|-- tests/
|   |-- ui/                 # UI tests (9 files: 3 TodoMVC + 6 SauceDemo)
|   |   |-- todomvc.spec.ts
|   |   |-- todomvc-pom.spec.ts
|   |   |-- todomvc-filter-pom.spec.ts
|   |   |-- saucedemo-login.spec.ts
|   |   |-- saucedemo-cart.spec.ts
|   |   |-- saucedemo-checkout.spec.ts
|   |   |-- saucedemo-logout.spec.ts
|   |   |-- saucedemo-menu.spec.ts
|   |   `-- saucedemo-products.spec.ts
|   `-- api/                # API tests (3 files)
|       |-- api-posts.spec.ts
|       |-- api-users.spec.ts
        `-- api-comments.spec.ts
|-- .github/workflows/playwright.yml
|-- playwright.config.ts
|-- package.json
`-- README.md
```

- `pages/` — 4 files: TodoPage, SauceLoginPage, SauceInventoryPage, SauceCartPage
- `tests/ui/` — 9 files: 3 TodoMVC files and 6 SauceDemo files (login, cart, checkout, logout, menu, products)
- `tests/api/` — 3 files: api-posts.spec.ts, api-users.spec.ts, and api-comments.spec.ts

## Learning Resources
This project builds on my earlier Playwright learning repository: https://github.com/mahmud-27/playwright-learning

## Roadmap
- Authentication reuse with storage state and credentials via .env
- Test data expansion
- Claude Code MCP
- Accessibility testing
