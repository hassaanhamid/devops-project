require('./hooks');

const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const NavigationPage = require('../pages/NavigationPage');
const DataParser = require('../utils/DataParser');

const data = DataParser.read('./testData/loginData.json');

test.describe('Logout Tests', () => {

  test('User can login and logout successfully', async ({ page }) => {

    const login = new LoginPage(page);
    const nav = new NavigationPage(page);

    // 
    // LOGIN STEP
    // 
    await login.goto();

    await login.login(
      data.validUsers[0].username,
      data.validUsers[0].password
    );

    // verify login 
    await expect(
      page.locator('[data-test="sidenav-user-full-name"]')
    ).toBeVisible();

    // 
    // LOGOUT STEP
    // 
    await nav.logout();

    // 
    // Logout assertio
    // 
    await expect(page).toHaveURL(/signin/);

    await expect(
      page.locator('[data-test="signin-submit"]')
    ).toBeVisible();

  });

});