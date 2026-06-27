require('./hooks');
const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const DataParser = require('../utils/DataParser');

const data = DataParser.read('./testData/loginData.json');

test.describe('Login B Tests', () => {
  test('Login - missing username prevents sign-in', async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();
    await login.login('', data.validUsers[0].password);

    const submitButton = page.locator('[data-test="signin-submit"]');
    await expect(submitButton).toBeDisabled();
    await expect(page).toHaveURL(/signin/);
  });

  test('Login - missing password prevents sign-in', async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();
    await login.login(data.validUsers[0].username, '');

    const submitButton = page.locator('[data-test="signin-submit"]');
    await expect(submitButton).toBeDisabled();
    await expect(page).toHaveURL(/signin/);
  });

  test('Login - credentials with surrounding whitespace are rejected', async ({ page }) => {
    const login = new LoginPage(page);
    const username = ` ${data.validUsers[0].username} `;
    const password = ` ${data.validUsers[0].password} `;

    await login.goto();
    await login.login(username, password);

    await expect(page).toHaveURL(/signin/);
    await expect(page.locator('[data-test="signin-submit"]')).toBeVisible();
  });

  test('Auth - protected page redirects unauthenticated user to signin', async ({ page }) => {
    await page.goto('/dashboard');

    await expect(page).toHaveURL(/signin/);
    await expect(page.locator('[data-test="signin-submit"]')).toBeVisible();
  });
});
