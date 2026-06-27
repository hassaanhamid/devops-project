const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const NavigationPage = require('../pages/NavigationPage');
const DashboardPage = require('../pages/DashboardPage');

const data = require('../testData/loginData.json');

require('./hooks');

const user = data.validUsers[0];


// 
// NOTIFICATIONS PAGE
// 

test('Navigation B - user can open Notifications page', async ({ page }) => {

  const login = new LoginPage(page);
  const nav = new NavigationPage(page);

  await login.goto();
  await login.login(user.username, user.password);

  await nav.openNotifications();

  await expect(page).toHaveURL(/notifications/i);

});


// 
// MULTI-PAGE NAVIGATION
// 

test('Navigation B - user can switch between Bank Accounts, Notifications, and Home without errors', async ({ page }) => {

  const login = new LoginPage(page);
  const nav = new NavigationPage(page);
  const dashboard = new DashboardPage(page);

  await login.goto();
  await login.login(user.username, user.password);

  await nav.openBankAccounts();
  await expect(page).toHaveURL(/bankaccounts/i);

  await nav.openNotifications();
  await expect(page).toHaveURL(/notifications/i);

  await nav.openHome();
  await expect(dashboard.userFullName).toBeVisible();

});


// 
// DIRECT LINK ACCESS
// 

test('Navigation B - logged-in user can access My Account page via direct URL', async ({ page }) => {

  const login = new LoginPage(page);

  await login.goto();
  await login.login(user.username, user.password);

  // Skip sidebar click, go straight to the route
  await page.goto('/user/settings');

  await expect(
    page.locator('[data-test="main"]')
  ).toBeVisible();

});


// 
// FULL MENU CHECK (Sanity?)
// 

test('Navigation B - all sidebar links are visible after login', async ({ page }) => {

  const login = new LoginPage(page);
  const nav = new NavigationPage(page);

  await login.goto();
  await login.login(user.username, user.password);

  await expect(nav.home).toBeVisible();
  await expect(nav.myAccount).toBeVisible();
  await expect(nav.bankAccounts).toBeVisible();
  await expect(nav.notifications).toBeVisible();
  await expect(nav.logoutBtn).toBeVisible();

});


// 
// BACK / FORWARD SESSION CHECK
// 

test('Navigation B - session persists when using browser back/forward between pages', async ({ page }) => {

  const login = new LoginPage(page);
  const nav = new NavigationPage(page);
  const dashboard = new DashboardPage(page);

  await login.goto();
  await login.login(user.username, user.password);

  await nav.openHome();
  await nav.openMyAccount();

  await page.goBack();
  await expect(dashboard.userFullName).toBeVisible();

  await page.goForward();
  await expect(dashboard.userFullName).toBeVisible();

});


// 
// REFRESH PERSISTENCE (element remains after refresh)
// 

test('Navigation B - sidebar links remain visible after page refresh', async ({ page }) => {

  const login = new LoginPage(page);
  const nav = new NavigationPage(page);

  await login.goto();
  await login.login(user.username, user.password);

  await page.reload();

  await expect(nav.home).toBeVisible();
  await expect(nav.logoutBtn).toBeVisible();

});