const { defineConfig } = require('@playwright/test');
const ConfigReader = require('./utils/ConfigReader');

module.exports = defineConfig({
  testDir: './tests',
  timeout: ConfigReader.get('timeout') || 30000,
  expect: {
    timeout: 5000
  },
  reporter: [
  ['list'],
  ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ['allure-playwright', { outputFolder: 'allure-results' }]
],
  use: {
    baseURL:
      process.env.BASE_URL ||
      (process.env.DOCKER ? "http://webapp:3000" : "http://localhost:3000"),
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    headless: true,
    actionTimeout: 30000,
    navigationTimeout: 30000,
    launchOptions: {
      args: ['--disable-features=HttpsUpgrades'],
    },
  },
});