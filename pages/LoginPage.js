const { withLocale } = require('../localization.config');

class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Login Form Input Locators (Structural and Language-Independent)
    this.emailInput = page.locator('input[type="email"]');
    this.passwordInput = page.locator('input[type="password"]');
    this.submitButton = page.locator('button', { hasText: /(Anmelden|Login|Sign in)/i });

    // Post-Login UI Verification Locators (Language-Independent)
    this.logoutButton = page.getByRole('button', { name: /(Logout|Sign out|Abmelden)/i }).or(page.getByText(/(Logout|Sign out|Abmelden)/i));
    this.twoFactorHeading = page.getByText(/(Zwei-Faktor-Authentifizierung|Two-factor authentication|2FA)/i);
  }

  /**
   * Navigate directly to the login page
   */
  async goto() {
    await this.page.goto(withLocale('/login'));
    await this.emailInput.waitFor({ state: 'visible' });
  }

  /**
   * Perform standard login action with email and password
   * @param {string} email
   * @param {string} password
   */
  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    
    await this.submitButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.submitButton.scrollIntoViewIfNeeded();
    await this.submitButton.click();
  }
}

module.exports = { LoginPage };


