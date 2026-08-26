const { test, expect } = require('@playwright/test');
const { CustomerRegistrationPage } = require('../pages/CustomerRegistrationPage');

test.describe('Customer Registration Automation Suite', () => {
  let regPage;

  test.beforeEach(async ({ page }) => {
    regPage = new CustomerRegistrationPage(page);
    await regPage.navigateToCustomerRegistration();
  });

  test('1. Successful Customer Registration Form Submission', async ({ page }) => {
    const uniqueEmail = regPage.generateUniqueEmail();

    // Fill customer registration form with valid test data
    await regPage.fillForm({
      firstName: 'Alex',
      lastName: 'Morgan',
      companyName: 'TechSolutions GmbH',
      email: uniqueEmail,
      password: 'SecurePass123!',
      acceptTerms: true,
    });

    // Submit form
    await regPage.submitForm();

    // Verify successful form submission via UI confirmation message
    await expect(regPage.confirmationText).toBeVisible({ timeout: 10000 });
  });

  test('2. Required Field Validation - Empty Form Submission', async ({ page }) => {
    // Attempt to submit form without entering any data
    await regPage.submitForm();

    // Verify confirmation message does NOT appear
    await expect(regPage.confirmationText).not.toBeVisible();

    // Verify that submission is blocked (form is not valid)
    // The submit button is disabled for empty form, confirming client-side validation
    const isSubmitButtonDisabled = await regPage.submitButton.isDisabled();
    
    expect(isSubmitButtonDisabled).toBeTruthy();
  });

  test('3. Field Validation - Invalid Email Format', async ({ page }) => {
    await regPage.fillForm({
      firstName: 'Jane',
      lastName: 'Doe',
      companyName: 'Acme Ltd',
      email: 'invalid-email-address',
      password: 'ValidPassword123!',
      acceptTerms: true,
    });

    await regPage.submitForm();

    // Form submission should be blocked
    await expect(regPage.confirmationText).not.toBeVisible();

    // Verify email format validation error message or HTML5 mismatch state
    const isMismatch = await regPage.emailInput.evaluate((el) => el.validity.typeMismatch || !el.validity.valid);
    const errorTexts = await regPage.validationErrors.allInnerTexts();
    const hasEmailErrorText = errorTexts.some((text) => /email/i.test(text));

    expect(isMismatch || hasEmailErrorText).toBeTruthy();
  });

  test('4. Field Validation - Password Complexity Requirements', async ({ page }) => {
    const uniqueEmail = regPage.generateUniqueEmail();

    // Fill form with password failing complexity requirements (e.g. missing number or special char)
    await regPage.fillForm({
      firstName: 'John',
      lastName: 'Smith',
      companyName: 'DevCorp',
      email: uniqueEmail,
      password: 'simplepassword',
      acceptTerms: true,
    });

    await regPage.submitForm();

    // Verify submission is blocked and password requirement error message is displayed
    await expect(regPage.confirmationText).not.toBeVisible();
    await expect(regPage.passwordErrorText).toBeVisible({ timeout: 5000 });
  });

  test('5. Field Validation - Unchecked Terms and Conditions', async ({ page }) => {
    const uniqueEmail = regPage.generateUniqueEmail();

    // Fill valid details but keep Terms & Conditions unchecked
    await regPage.fillForm({
      firstName: 'Sarah',
      lastName: 'Connor',
      companyName: 'Cyberdyne Systems',
      email: uniqueEmail,
      password: 'SecurePass123!',
      acceptTerms: false,
    });

    await regPage.submitForm();

    // Submission must not succeed without accepting terms
    await expect(regPage.confirmationText).not.toBeVisible();
  });

  test('6. Navigation - Access Customer Registration from Login Page', async ({ page }) => {
    await regPage.navigateToCustomerRegistration();

    // Verify Customer Registration URL and form elements are loaded
    await expect(page).toHaveURL(/.*customer\/signup.*/);
    await expect(regPage.firstNameInput).toBeVisible();
  });
});


