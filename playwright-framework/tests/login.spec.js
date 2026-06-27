require('./hooks');
const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const DataParser = require('../utils/DataParser');

const data = DataParser.read('./testData/loginData.json');

test.describe('Login Tests', () => {

  //  VALID LOGIN
  test(`Valid Login - ${data.validUsers[0].username}`, async ({ page }) => {

    const login = new LoginPage(page);

    await login.goto();
    await login.login(
      data.validUsers[0].username,
      data.validUsers[0].password
    );

    // SUCCESS INDICATOR 
    await expect(
      page.locator('[data-test="sidenav-user-full-name"]')
    ).toBeVisible();
  });

  // MEANINGFUL INVALID CASES
  const meaningfulInvalidUsers = data.invalidUsers.filter(
    user => user.username && user.password
  );

  meaningfulInvalidUsers.forEach((user, index) => {

    test(`Invalid Login - case ${index + 1}`, async ({ page }) => {

      const login = new LoginPage(page);

      await login.goto();
      await login.login(user.username, user.password);

      // 
      await expect(page).toHaveURL(/signin/);

      //
      await expect(
        page.locator('[data-test="signin-submit"]')
      ).toBeVisible();
    });

  });

});