require('./hooks');
const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const NavigationPage = require('../pages/NavigationPage');
const AccountSettingsPage = require('../pages/AccountSettingsPage');
const DataParser = require('../utils/DataParser');

const data = DataParser.read('./testData/loginData.json');

test('Navigation flow test', async ({ page }) => {

  const login = new LoginPage(page);
  const nav = new NavigationPage(page);

  await login.goto();
  await login.login(
    data.validUsers[0].username,
    data.validUsers[0].password
  );

  await nav.openHome();
  await nav.openMyAccount();
  await nav.openBankAccounts();
  await nav.openNotifications();
  await nav.logout();

});

test('Account settings phone number update persists after navigation', async ({ page }) => {
  const login = new LoginPage(page);
  const nav = new NavigationPage(page);
  const accountSettings = new AccountSettingsPage(page);

  await login.goto();
  await login.login(
    data.validUsers[0].username,
    data.validUsers[0].password
  );

  await nav.openMyAccount();
  await accountSettings.fillPhoneNumber('398-225-9955');
  await expect(await accountSettings.getPhoneNumber()).toBe('398-225-9955');

  await accountSettings.saveChanges();

  await nav.openHome();
  await nav.openMyAccount();

  await expect(await accountSettings.getPhoneNumber()).toBe('398-225-9955');



  
});

test('User session persists across navigation', async ({ page }) => {

  const login = new LoginPage(page);
  const nav = new NavigationPage(page);

  await login.goto();

  await login.login(
    data.validUsers[0].username,
    data.validUsers[0].password
  );

  await nav.openHome();

  await expect(
    page.locator(
      '[data-test="sidenav-user-full-name"]'
    )
  ).toBeVisible();

  await nav.openBankAccounts();

  await expect(
    page.locator(
      '[data-test="sidenav-user-full-name"]'
    )
  ).toBeVisible();

  await nav.openNotifications();

  await expect(
    page.locator(
      '[data-test="sidenav-user-full-name"]'
    )
  ).toBeVisible();

});

test('Sidebar drawer opens and closes with the toggle button', async ({ page }) => {
  const login = new LoginPage(page);
  const nav = new NavigationPage(page);

  await login.goto();
  await login.login(
    data.validUsers[0].username,
    data.validUsers[0].password
  );

  const drawerToggle = page.locator('button[aria-label="open drawer"]').first();
  const sidebarDrawer = page.locator('div[class*="MuiDrawer-paper"]');

  await expect(drawerToggle).toBeVisible();
  await expect(sidebarDrawer).toBeVisible();

  await drawerToggle.click();
  await expect(sidebarDrawer).toBeHidden();

  await drawerToggle.click();
  await expect(sidebarDrawer).toBeVisible();
});