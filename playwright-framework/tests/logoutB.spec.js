const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const NavigationPage = require('../pages/NavigationPage');
const DashboardPage = require('../pages/DashboardPage');

const data = require('../testData/loginData.json');

require('./hooks');

const user = data.validUsers[0];


// 
// DASHBOARD DATA HIDDEN AFTER LOGOUT
// 

test('Logout B - dashboard data is no longer visible after logout', async ({ page }) => {

  const login = new LoginPage(page);
  const nav = new NavigationPage(page);
  const dashboard = new DashboardPage(page);

  await login.goto();
  await login.login(user.username, user.password);

  await dashboard.waitForLoad();

  await nav.logout();

  await expect(dashboard.userFullName).not.toBeVisible();

});


// 
// BACK BUTTON AFTER LOGOUT
// 

test('Logout B - browser back button after logout does not restore dashboard access', async ({ page }) => {

  const login = new LoginPage(page);
  const nav = new NavigationPage(page);
  const dashboard = new DashboardPage(page);

  await login.goto();
  await login.login(user.username, user.password);

  await dashboard.waitForLoad();

  await nav.logout();

  await page.goBack();

  // Should still be on the login screen, not the dashboard
  await expect(login.username).toBeVisible();
  await expect(dashboard.userFullName).not.toBeVisible();

});


// 
// PROTECTED ROUTE (privileged) AFTER LOGOUT
// 

test('Logout B - direct navigation to a protected route after logout redirects to signin', async ({ page }) => {

  const login = new LoginPage(page);
  const nav = new NavigationPage(page);

  await login.goto();
  await login.login(user.username, user.password);

  await nav.logout();

  await page.goto('/bankaccounts');

  await expect(page).toHaveURL(/signin|login|auth/i);

});


//
// SIDEBAR GONE, LOGIN SCREEN SHOWN
// 

test('Logout B - navigation menu disappears and login screen is shown after logout', async ({ page }) => {

  const login = new LoginPage(page);
  const nav = new NavigationPage(page);

  await login.goto();
  await login.login(user.username, user.password);

  await nav.logout();

  await expect(nav.home).not.toBeVisible();
  await expect(login.username).toBeVisible();
  await expect(login.password).toBeVisible();

});