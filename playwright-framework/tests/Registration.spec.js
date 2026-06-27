require('./hooks');

const { test, expect } = require('@playwright/test');

const RegistrationPage = require('../pages/RegistrationPage');
const LoginPage = require('../pages/LoginPage');
const DataParser = require('../utils/DataParser');

const data = DataParser.read('./testData/registrationData.json');

test.describe('Registration Tests', () => {

  // VALID REGISTRATION
  test(`Valid Registration - New User`, async ({ page }) => {

    const registration = new RegistrationPage(page);
    const login = new LoginPage(page);

    // Generate unique username, to avoid conflicts
    const uniqueUsername = `${data.validUser.username}_${Date.now()}`;
    const testData = {
      ...data.validUser,
      username: uniqueUsername
    };

    // Step 1: Navigate to registration
    // Step 2: Complete Registration
    await registration.goto();
    
    await registration.register(
      testData.firstName,
      testData.lastName,
      testData.username,
      testData.password,
      testData.confirmPassword
    );

    // Step 3: After successful registration,should be on the login page
    // Step 4:Verify sign-in page
    await expect(page).toHaveURL(/signin/);

    // Step 5: Login with the new account
    await login.login(
      testData.username,
      testData.password
    );

    // Step 6: Verify successful login
    await expect(
      page.locator('[data-test="sidenav-user-full-name"]')
    ).toBeVisible();

    // Verify the full name 
    const userFullName = await page.locator('[data-test="sidenav-user-full-name"]').textContent();
    expect(userFullName).toContain(testData.firstName);

    // Check for last name - Optional??
    const lastNameInitial = testData.lastName.charAt(0);
    expect(userFullName).toMatch(new RegExp(`${testData.firstName}.*${lastNameInitial}`, 'i'));
  });

});
