const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test.describe('Standard Login - Positive Flow', () => {
  test('Successful Login with Valid Credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Navigate to the Login page
    await loginPage.goto();

    // 2. Perform Login with valid user credentials
    const email = process.env.TEST_USER_EMAIL || 'your.email+fakedata44336@gmail.com';
    const password = process.env.TEST_USER_PASSWORD || 'fakedata44336!';
    await loginPage.login(email, password);

    // 3. Verify successful login based on actual UI redirection and post-login elements
    await expect(page).not.toHaveURL(/\/login$/);
    await expect(loginPage.logoutButton.or(loginPage.twoFactorHeading)).toBeVisible({ timeout: 15000 });
  });
});
