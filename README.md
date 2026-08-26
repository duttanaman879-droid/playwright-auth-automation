# Playwright JS Automated Test Suite

A modular, scalable Playwright JavaScript automation testing framework designed for **Customer Registration**, **Standard Login**, and **Enterprise SSO Login** flows on `auth.pre.stgrapidusertests.com`.

---

## 🛠️ Project Structure

```text
playwright-auth-automation/
├── pages/
│   ├── CustomerRegistrationPage.js   # POM for Customer Registration Flow
│   ├── LoginPage.js                  # POM for Standard Login Flow
│   └── SSOLoginPage.js               # POM for Enterprise SSO Login Flow
├── tests/
│   ├── customer-registration.spec.js # 6 Test Cases: Registration & Validation
│   ├── login.spec.js                  # Positive Standard Login Test Case
│   └── sso-login.spec.js              # Positive Enterprise SSO Redirection Test Case
├── package.json                       # Scripts and project dependencies
├── playwright.config.js               # Environment config, HTTP Basic Auth & Parallelism
├── localization.config.js             # Language/locale configuration
└── README.md                          # Framework documentation
```

---

## 🚀 Installation & Prerequisites

### Prerequisites
- [Node.js](https://nodejs.org/) v16 or higher.
- Project dependencies installed with `npm install`.
- A configured `.env` file containing valid credentials.

### Setup
1. Clone or navigate to the repository directory:
   ```bash
   cd playwright-auth-automation
   ```

2. Configure environment variables:
   ```bash
   cp .env.example .env
   ```

   On Windows Command Prompt, use:
   ```cmd
   copy .env.example .env
   ```

   **Important:** After creating `.env`, open it and replace the placeholder values with real credentials:
   ```env
   BASIC_AUTH_USERNAME="your_basic_auth_username"
   BASIC_AUTH_PASSWORD="your_basic_auth_password"
   TEST_USER_EMAIL="your_test_user_email"
   TEST_USER_PASSWORD="your_test_user_password"
   # Optional: SSO test email (defaults to sso@rapidusertests.com)
   SSO_TEST_EMAIL="sso@yourdomain.com"
   # Optional: SSO provider URL pattern regex (defaults to Okta/Auth0)
   SSO_PROVIDER_URL_PATTERN="https://([a-zA-Z0-9-]+\\.)*(your-idp\\.com)(/.*)?$"
   # Optional: Test language (defaults to English)
   TEST_LANGUAGE="English"
   ```

3. Install project dependencies:
   ```bash
   npm install
   ```

   **Mandatory:** Run `npm install` before running any Playwright command. Without this step, Node.js cannot find required modules such as `dotenv` or `@playwright/test`.

4. Install the Chromium browser if it was not installed automatically:
   ```bash
   npx playwright install chromium
   ```

   In many Playwright setups, browsers may already be installed after dependency installation. Run this command only if Playwright reports that the Chromium browser is missing.

---

## 🧪 Running Tests

### 1. Run Complete Test Suite in Headless Mode
Executes all 8 automated test scenarios:
```bash
npm test
```

### 2. Run Tests with a Specific Number of Workers
The framework is configured with `fullyParallel: true`. Playwright can run tests in parallel:
```bash
npx playwright test --workers=4
```

### 3. Run Tests in Interactive UI Mode
Opens Playwright's visual test runner:
```bash
npm run test:ui
```

### 4. Run Tests in Headed Mode
Runs tests with a visible browser window:
```bash
npm run test:headed
```

### 5. Run a Specific Test File
```bash
npx playwright test tests/customer-registration.spec.js
npx playwright test tests/login.spec.js
npx playwright test tests/sso-login.spec.js
```

### 6. View HTML Execution Report
```bash
npm run test:report
```

---

## 🌐 Running Tests in German Language

The framework supports testing in both English and German. The language is controlled by the `TEST_LANGUAGE` environment variable.

### Run Tests in German (Headless)
```bash
# Linux/macOS
TEST_LANGUAGE=German npm test

# Windows Command Prompt
set TEST_LANGUAGE=German && npm test

# Windows PowerShell
$env:TEST_LANGUAGE="German"; npm test
```

### Run Tests in English (Explicit)
```bash
# Linux/macOS
TEST_LANGUAGE=English npm test

# Windows Command Prompt
set TEST_LANGUAGE=English && npm test

# Windows PowerShell
$env:TEST_LANGUAGE="English"; npm test
```

When running in German:
- The browser locale is set to `de-DE`
- The `Accept-Language` header is set to `de-DE,de;q=0.9`
- URLs automatically include `?locale=de`
- Page Object locators use regex patterns that match both English and German text (e.g., `/(Anmelden|Login|Sign in)/i`)

---

## 📐 Architecture & Engineering Choices

### 1. Page Object Model (POM) Design Pattern
- Every web page (`CustomerRegistrationPage`, `LoginPage`, `SSOLoginPage`) isolates its DOM locators and user interaction workflows inside a dedicated class file under `pages/`.
- Test specs (`tests/*.spec.js`) interact strictly via high-level POM methods, keeping test specs concise, maintainable, and DRY.

### 2. Independent Test Execution & Dynamic Test Data
- **Zero Inter-Test Dependency**: Every test suite cleans/resets its state by initializing an independent browser page context in `beforeEach`.
- **Dynamic Unique Data**: Registration scenarios utilize `generateUniqueEmail()` (`customer_${Date.now()}_${random}@example.com`) to prevent duplicate email registration failures during repeated or parallel execution.

### 3. Parallel Execution Readiness
- `fullyParallel: true` enabled in `playwright.config.js`.
- Tests run completely independent of execution order. No shared state or order dependency exists between test cases.

### 4. Localization & Language-Independent Locators
- Page Objects utilize structural element attributes (e.g. `#email_input`, `input[type="email"]`, `#password_input`) and case-insensitive regular expressions for buttons and assertions (e.g., `/(Anmelden|Login|Sign in)/i`).
- This ensures test stability regardless of whether the environment renders German or English UI text.

### 5. Robust Actionability & Viewport Handling
- A standard desktop viewport (`1280x720`) is configured in `playwright.config.js`.
- Explicit visibility waits and `scrollIntoViewIfNeeded()` are used before important clicks to make execution more reliable in headless, headed, and Playwright UI modes.

### 6. Environment Configuration & Security
- Sensitive credentials should be stored in `.env`.
- `.env` is excluded from git using `.gitignore`.
- `dotenv` loads environment variables from `.env` into `process.env` at runtime.
- HTTP Basic Auth for the staging environment is handled centrally in `playwright.config.js`.
- Never commit real credentials. Keep only `.env.example` as the safe template.

### 7. SSO Login Scope
- The SSO test (`sso-login.spec.js`) verifies redirection to the external Identity Provider, such as Okta or Auth0.
- Full SSO authentication happens on the external Identity Provider and is outside the current scope of this test suite.
