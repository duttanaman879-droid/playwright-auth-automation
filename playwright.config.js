// @ts-check
require('dotenv').config();
const { defineConfig, devices } = require('@playwright/test');
const { getLocale } = require('./localization.config');

const currentLocale = getLocale();
const isDe = currentLocale === 'de';

module.exports = defineConfig({
  testDir: './tests',
  timeout: 45000,
  expect: {
    timeout: 15000,
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 2 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'https://auth.pre.stgrapidusertests.com',
    locale: isDe ? 'de-DE' : 'en-US',
    extraHTTPHeaders: {
      'Accept-Language': isDe ? 'de-DE,de;q=0.9' : 'en-US,en;q=0.9',
    },
    httpCredentials: {
      username: process.env.BASIC_AUTH_USERNAME || '',
      password: process.env.BASIC_AUTH_PASSWORD || '',
    },
    // viewport: { width: 1280, height: 720 },
    // trace: 'on-first-retry',
    screenshot: 'on',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});


