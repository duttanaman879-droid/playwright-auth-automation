const { withLocale } = require('../localization.config');

class SSOLoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locators for SSO Login Flow (Language-Independent)
    this.ssoNavigationLink = page.locator('a', { hasText: /(SSO Login|SSO)/i });
    this.emailInput = page.locator('#username, input[name="username"]');
    this.continueButton = page.locator('button[name="action"], button[type="submit"]');
  }

  /**
   * Navigate directly to the SSO Login page or via the main login page
   */
  async goto() {
    await this.page.goto(withLocale('/login'));
    await this.ssoNavigationLink.click();
    await this.emailInput.waitFor({ state: 'visible', timeout: 15000 });
  }

  /**
   * Initiate SSO login using enterprise email
   * @param {string} email
   */
  async initiateSSO(email) {
    await this.emailInput.fill(email);
    await this.continueButton.click();
  }
}

module.exports = { SSOLoginPage };

