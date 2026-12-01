# SQA Project – OrangeHRM Test Automation (Playwright)

**Student:** Halima Fahim (F23BSCS019), BSCS, Kinnaird College for Women
**Application under test:** [OrangeHRM Open Source Demo](https://opensource-demo.orangehrmlive.com/) (login: `Admin` / `admin123`)

## Tool used
- **Playwright Test** (`@playwright/test`) with **TypeScript**, running on Chromium
- **Page Object Model (POM)** design pattern
- Built-in HTML and JSON reporters for the execution reports

## Prerequisites
- **Node.js 18 or newer** (check with `node -v`)
- **npm** (installed with Node.js)
- An internet connection (the tests run against the live public demo site)

## Setup
```bash
cd sqa-project
npm install                       # installs Playwright and TypeScript
npx playwright install chromium   # downloads the browser
```

## How to run the scripts
| Command | What it does |
|---|---|
| `npx playwright test` | Runs all 25 test cases headless |
| `npx playwright test --headed` | Runs them with the browser visible |
| `npx playwright test tests/login.spec.ts` | Runs one spec file |
| `npx playwright test -g TC_01` | Runs one test case by ID |
| `npx playwright show-report reports/html-report` | Opens the HTML execution report |
| `npx tsc --noEmit -p .` | Type-checks the project |

To test another environment or account, set `BASE_URL`, `APP_USERNAME` and `APP_PASSWORD` as environment variables before running.

## Project folder structure
```
sqa-project/
├── tests/                  # Test scripts (25 test cases, grouped by feature)
│   ├── login.spec.ts       #   login, logout, forgot password, access control
│   ├── navigation.spec.ts  #   side-menu navigation and menu search
│   ├── pim.spec.ts         #   PIM: add employee
│   ├── admin.spec.ts       #   Admin: system user search
│   └── bva.spec.ts         #   Boundary Value Analysis tests
├── pages/                  # Page Objects: locators and page actions
│   ├── LoginPage.ts
│   ├── DashboardPage.ts    #   top bar and side menu shared by every page
│   ├── PIMPage.ts
│   └── AdminPage.ts
├── fixtures/
│   └── fixtures.ts         # Custom fixtures: page objects plus a "loggedIn" state
├── test-data/              # Test data kept out of the scripts
│   ├── users.json          #   valid and invalid credentials, user search data
│   ├── employees.json      #   employee data, field limits, menu search keywords
│   └── messages.json       #   expected validation and result messages
├── utils/
│   └── helpers.ts          # Reusable helpers (strings of exact length for BVA, unique IDs)
├── config/
│   └── env.ts              # Base URL and credentials (overridable by env variables)
├── reports/                # Execution reports: html-report/, results.json, failure artifacts
├── playwright.config.ts    # Runner config: timeouts, retries, reporters, browser
├── tsconfig.json
└── package.json
```

### Purpose of the main folders
- **tests/**: only test logic and assertions. Each test title starts with its Test Case ID (for example `TC_01_Login_Valid`), so the results map directly to the Excel sheet.
- **pages/**: all locators and page interactions. If the UI changes, only this folder needs updating.
- **fixtures/**: gives each test its page objects ready to use, and a `loggedIn` fixture that signs in before the test starts.
- **test-data/**: input values, field limits and expected messages, kept separate from the code.
- **utils/**: small reusable functions shared by the tests.
- **config/**: environment settings (URL and credentials) in one place.
- **reports/**: generated after each run. It holds the HTML report, the JSON results, and screenshots, videos and traces of any failed tests.

## Test coverage (25 automated test cases)
| Type | Count | IDs |
|---|---|---|
| Positive | 10 | TC_01 – TC_10 |
| Negative | 10 | TC_11 – TC_20 |
| Boundary Value Analysis | 5 | TC_21 – TC_25 |

The full test case design and the execution results are in `SQA_Test_Cases_OrangeHRM.xlsx`.

## Notes
- The tests run one at a time (`workers: 1`) with one retry, because the demo site is shared publicly and can be slow.
- TC_09 creates a real employee on the public demo. A unique last-name suffix is added so each run creates a new record.
