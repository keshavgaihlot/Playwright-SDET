# Playwright-SDET

A comprehensive Software Development Engineer in Test (SDET) project using Playwright for automated testing of web applications.

## 📋 Table of Contents

- [Overview](#overview)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [Running Tests](#running-tests)
- [Page Object Model](#page-object-model)
- [Test Configuration](#test-configuration)
- [Best Practices](#best-practices)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

This repository contains a robust test automation framework built with Playwright. It follows SDET principles and best practices including:

- **Page Object Model (POM)** - Separation of test logic and page interactions
- **Modular Architecture** - Reusable components and utilities
- **Configuration Management** - Environment-based test configuration
- **Cross-browser Testing** - Support for Chromium, Firefox, and WebKit
- **Parallel Execution** - Run tests concurrently for faster feedback
- **Reporting** - Detailed test reports with screenshots and videos

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** v14 or higher ([Download](https://nodejs.org/))
- **npm** v6 or higher (comes with Node.js)
- **Git** for version control
- A modern web browser (Chrome, Firefox, or Edge)

## 🚀 Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/keshavgaihlot/Playwright-SDET.git
   cd Playwright-SDET
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

## 📁 Project Structure

```
Playwright-SDET/
├── tests/
│   ├── ui/                      # UI test files
│   │   ├── login.spec.js
│   │   ├── dashboard.spec.js
│   │   └── user-profile.spec.js
│   ├── api/                     # API test files
│   └── integration/             # Integration tests
├── pages/
│   ├── base.page.js             # Base page class with common methods
│   ├── login.page.js
│   ├── dashboard.page.js
│   └── user-profile.page.js
├── utils/
│   ├── helpers.js               # Common helper functions
│   ├── logger.js                # Logging utility
│   ├── wait.js                  # Custom wait utilities
│   └── constants.js             # Test constants and test data
├── config/
│   ├── playwright.config.js     # Main Playwright configuration
│   └── test.config.js           # Test environment configuration
├── fixtures/
│   ├── test-data.json           # Test data files
│   └── mocks/                   # Mock data for testing
├── reports/
│   └── index.html               # HTML test reports
├── .env                         # Environment variables
├── package.json
└── README.md
```

### Key Directories Explained:

- **tests/** - Contains all test files organized by test type (UI, API, Integration)
- **pages/** - Page Object Model classes representing web pages
- **utils/** - Shared utility functions and helpers used across tests
- **config/** - Configuration files for Playwright and test environment
- **fixtures/** - Test data and mock data
- **reports/** - Generated test reports and artifacts

## 🧪 Running Tests

### Run all tests:
```bash
npm test
```

### Run tests in a specific file:
```bash
npx playwright test tests/ui/login.spec.js
```

### Run tests with a specific tag:
```bash
npx playwright test --grep @smoke
```

### Run tests in UI mode (interactive):
```bash
npx playwright test --ui
```

### Run tests in headed mode (see browser):
```bash
npx playwright test --headed
```

### Run tests in a specific browser:
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Run tests in debug mode:
```bash
npx playwright test --debug
```

### Generate test report:
```bash
npx playwright show-report
```

## 🏗️ Page Object Model

The Page Object Model (POM) is a design pattern used to abstract web page elements and interactions:

### Example Page Class:

```javascript
// pages/login.page.js
class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = '#username';
    this.passwordInput = '#password';
    this.loginButton = 'button:has-text("Login")';
  }

  async goto() {
    await this.page.goto('/login');
  }

  async enterUsername(username) {
    await this.page.fill(this.usernameInput, username);
  }

  async enterPassword(password) {
    await this.page.fill(this.passwordInput, password);
  }

  async clickLogin() {
    await this.page.click(this.loginButton);
  }

  async login(username, password) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }
}

module.exports = LoginPage;
```

### Example Test Usage:

```javascript
// tests/ui/login.spec.js
const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/login.page');

test.describe('Login Page', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('should login successfully with valid credentials', async ({ page }) => {
    await loginPage.login('testuser@example.com', 'password123');
    await expect(page).toHaveURL('/dashboard');
  });
});
```

## ⚙️ Test Configuration

Configure tests in `config/playwright.config.js`:

```javascript
module.exports = {
  testDir: './tests',
  timeout: 30000,
  retries: 1,
  use: {
    baseURL: process.env.BASE_URL || 'https://example.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
};
```

## 📊 Environment Variables

Create a `.env` file in the root directory:

```env
BASE_URL=https://example.com
TEST_USER_EMAIL=testuser@example.com
TEST_USER_PASSWORD=password123
API_BASE_URL=https://api.example.com
```

Load environment variables in your tests:
```javascript
require('dotenv').config();
const baseURL = process.env.BASE_URL;
```

## ✅ Best Practices

1. **Use Page Object Model** - Encapsulate page elements and interactions
2. **Avoid Hard Waits** - Use Playwright's auto-waiting and explicit waits
3. **Use Data-Test Attributes** - Add `data-testid` attributes to elements for reliable selection
4. **Keep Tests Independent** - Each test should be able to run independently
5. **Use Fixtures** - Utilize Playwright fixtures for setup and teardown
6. **Meaningful Assertions** - Use clear, descriptive assertions
7. **Organize Tests with Tags** - Use `@smoke`, `@regression` tags for test categorization
8. **Handle Timeouts** - Set appropriate timeouts for different test types
9. **Use Fixtures for Test Data** - Separate test data from test logic
10. **Parallel Execution** - Configure parallel test execution for faster feedback

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Style

- Use consistent naming conventions
- Follow JavaScript ES6+ standards
- Add comments for complex logic
- Run tests before submitting PR

## 📚 Resources

- [Playwright Documentation](https://playwright.dev/)
- [Page Object Model Pattern](https://playwright.dev/docs/pom/)
- [Best Practices](https://playwright.dev/docs/best-practices/)
- [Debugging Guide](https://playwright.dev/docs/debug/)

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

Created by [keshavgaihlot](https://github.com/keshavgaihlot)

## 📧 Support

For support, issues, or questions, please open an [GitHub Issue](https://github.com/keshavgaihlot/Playwright-SDET/issues).

---

**Happy Testing! 🎉**
