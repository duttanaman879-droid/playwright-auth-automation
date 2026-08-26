const { test, expect } = require('@playwright/test');
const { SSOLoginPage } = require('../pages/SSOLoginPage');

test.describe('SSO Login - Positive Flow', () => {
  test('Successful Redirection and Provider Handshake for Enterprise SSO Login', async ({ page }) => {
    const ssoPage = new SSOLoginPage(page);

    // 1. Navigate to the SSO Login screen
    await ssoPage.goto();

    // 2. Initiate SSO flow using enterprise user domain
    const ssoEmail = process.env.SSO_TEST_EMAIL || 'sso@rapidusertests.com';
    await ssoPage.initiateSSO(ssoEmail);

    // 3. Verify successful SSO routing & redirection to the external Identity Provider
    const expectedSsoProviderUrl = process.env.SSO_PROVIDER_URL_PATTERN
      ? new RegExp(process.env.SSO_PROVIDER_URL_PATTERN)
      : /https:\/\/([a-zA-Z0-9-]+\.)*(okta\.com|auth0\.com)(\/.*)?$/;

    await expect(page).toHaveURL(expectedSsoProviderUrl, { timeout: 15000 });
  });
});
