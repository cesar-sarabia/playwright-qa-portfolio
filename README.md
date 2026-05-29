# Playwright QA Portfolio

Professional QA automation framework built with Playwright and TypeScript to demonstrate UI automation, API testing, reporting, and CI practices in a public portfolio repository.

## Problem It Solves

Many QA automation examples show isolated tests without architecture, maintainability, or execution evidence. This repository shows how I structure an automation project that can be understood by engineers, QA leads, and recruiters during a technical interview.

The framework covers:

- UI automation against [The Internet](https://the-internet.herokuapp.com/).
- API testing against [Restful Booker](https://restful-booker.herokuapp.com/) and optional [ReqRes](https://reqres.in/).
- Page Object Model for UI flows.
- Shared fixtures and API utilities.
- HTML reporting, traces, screenshots, videos on failure, and GitHub Actions.

## Stack

- Playwright
- TypeScript
- Node.js
- GitHub Actions
- Playwright HTML Reporter
- Page Object Model

## Architecture

```text
.
├── tests/
│   ├── ui/                 # Browser-based test scenarios
│   └── api/                # API validations
├── pages/                  # Page Objects for UI screens
├── fixtures/               # Test data
├── utils/                  # Shared API helpers
├── docs/evidence/          # Screenshots or exported visual evidence
├── playwright.config.ts    # Playwright projects, reporters, retries
└── .github/workflows/      # CI execution
```

## Automated Coverage

### UI

- Login with valid credentials.
- Login with invalid credentials.
- Checkbox initial state and user interaction.
- Dynamic loading with explicit synchronization.

### API

- Create a booking in Restful Booker.
- Retrieve a booking by id and validate the response.
- Generate an auth token for protected booking operations.
- Optionally validate ReqRes users and user creation when `REQRES_API_KEY` is configured.

## How To Run

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

Run all tests:

```bash
npm test
```

Run only UI tests:

```bash
npm run test:ui
```

Run only API tests:

```bash
npm run test:api
```

Open the HTML report:

```bash
npm run report
```

## ReqRes API Key

ReqRes currently requires an `x-api-key` header. To run those tests locally, create a free key in ReqRes and export it before execution:

```bash
export REQRES_API_KEY="your-key"
npm run test:api
```

If `REQRES_API_KEY` is not set, the ReqRes tests are skipped so the core portfolio suite can still run in CI.

## Evidence

Playwright generates an HTML report after each run:

```bash
npx playwright show-report
```

In GitHub Actions, the report is uploaded as an artifact named `playwright-report`.

Recommended screenshots to add after the first successful run:

- HTML report summary.
- A passing GitHub Actions workflow.
- A trace viewer example for a failed or retried test.

## CI

The workflow in `.github/workflows/playwright.yml` runs the suite on:

- Push to `main`.
- Pull request to `main`.
- Manual dispatch.

The workflow installs dependencies, installs Playwright browsers, runs the test suite, and uploads the HTML report.

## Next Steps For This Repository

- Add tags such as `@smoke`, `@regression`, and `@api`.
- Add Allure reporting.
- Add visual testing examples.
- Add Docker execution.

## Future Portfolio Repositories

These items belong to separate repositories that can be linked from my GitHub profile README and future portfolio dashboard:

- Selenium Java automation portfolio.
- Cypress UI automation portfolio.
- Appium mobile automation portfolio.
- Selenium Grid cross-browser execution portfolio.
