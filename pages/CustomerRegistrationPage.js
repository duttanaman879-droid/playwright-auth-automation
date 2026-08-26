const crypto = require('crypto');
const { withLocale } = require('../localization.config');

class CustomerRegistrationPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Navigation locators (language-independent regex matching)
    this.loginRegistrationLink = page.locator('a', { hasText: /(Neu Registrieren|Register|Sign up|Create account)/i });

    // Customer Registration Form input locators (structural attribute selectors)
    this.firstNameInput = page.locator('#first_name_input');
    this.lastNameInput = page.locator('#last_name_input');
    this.companyNameInput = page.locator('#company_name_input');
    this.emailInput = page.locator('#email_input');
    this.passwordInput = page.locator('#password_input');
    this.termsCheckbox = page.locator('#terms, #agree, #accept_terms, #comments, input[type="checkbox"]');
    this.submitButton = page.locator('button', { hasText: /(Neu Registrieren|Register|Sign up|Create account)/i });

    // UI Feedback & Success locators (language-independent regex matching)
    this.confirmationText = page.getByText(/(Bitte bestätige deine E-Mail Adresse|Confirm your email address)/i);
    this.passwordErrorText = page.getByText(/(Passwort.*mindestens|Password.*at least)/i);
    this.validationErrors = page.locator('[data-testid="validation-error"], .field-error, .error-message, .text-red-500, .text-red-600, .text-danger');
  }

  /**
   * Navigate from Login page to Customer Registration page
   */
  async navigateToCustomerRegistration() {
    await this.page.goto(withLocale('/login'));
    await this.loginRegistrationLink.waitFor({ state: 'attached', timeout: 15000 });
    await this.loginRegistrationLink.click();
    await this.firstNameInput.waitFor({ state: 'visible', timeout: 15000 });
  }

  /**
   * Navigate directly to Customer Registration URL
   */
  async gotoDirect() {
    await this.page.goto(withLocale('/customer/signup'));
    await this.firstNameInput.waitFor({ state: 'visible', timeout: 15000 });
  }

  /**
   * Fill out the Customer Registration form
   * @param {Object} formData
   */
  async fillForm(formData = {}) {
    if (formData.firstName !== undefined) {
      await this.firstNameInput.fill(formData.firstName);
    }
    if (formData.lastName !== undefined) {
      await this.lastNameInput.fill(formData.lastName);
    }
    if (formData.companyName !== undefined) {
      await this.companyNameInput.fill(formData.companyName);
    }
    if (formData.email !== undefined) {
      await this.emailInput.fill(formData.email);
    }
    if (formData.password !== undefined) {
      await this.passwordInput.fill(formData.password);
    }
    if (formData.acceptTerms === true) {
      await this.termsCheckbox.check();
    } else if (formData.acceptTerms === false) {
      await this.termsCheckbox.uncheck();
    }
  }

  /**
   * Submit the Customer Registration form
   */
  async submitForm() {
    await this.submitButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.submitButton.scrollIntoViewIfNeeded();
    if (await this.submitButton.isEnabled()) {
      await this.submitButton.click();
    } else {
      // Attempt click on disabled button to test validation behavior
      await this.submitButton.click({ force: true }).catch(() => {});
    }
  }

  /**
   * Generate a unique email address to ensure tests remain independent during parallel execution
   */
  generateUniqueEmail() {
    const randomHex = crypto.randomBytes(4).toString('hex');
    return `customer_${Date.now()}_${randomHex}@example.com`;
  }
}

module.exports = { CustomerRegistrationPage };




