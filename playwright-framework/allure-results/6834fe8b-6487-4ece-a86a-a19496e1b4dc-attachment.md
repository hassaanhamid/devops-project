# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: navigation.spec.js >> Account settings phone number update persists after navigation
- Location: tests\navigation.spec.js:30:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "398-225-9955"
Received: "398-225-9900"
```

# Test source

```ts
  1   | require('./hooks');
  2   | const { test, expect } = require('@playwright/test');
  3   | 
  4   | const LoginPage = require('../pages/LoginPage');
  5   | const NavigationPage = require('../pages/NavigationPage');
  6   | const AccountSettingsPage = require('../pages/AccountSettingsPage');
  7   | const DataParser = require('../utils/DataParser');
  8   | 
  9   | const data = DataParser.read('./testData/loginData.json');
  10  | 
  11  | test('Navigation flow test', async ({ page }) => {
  12  | 
  13  |   const login = new LoginPage(page);
  14  |   const nav = new NavigationPage(page);
  15  | 
  16  |   await login.goto();
  17  |   await login.login(
  18  |     data.validUsers[0].username,
  19  |     data.validUsers[0].password
  20  |   );
  21  | 
  22  |   await nav.openHome();
  23  |   await nav.openMyAccount();
  24  |   await nav.openBankAccounts();
  25  |   await nav.openNotifications();
  26  |   await nav.logout();
  27  | 
  28  | });
  29  | 
  30  | test('Account settings phone number update persists after navigation', async ({ page }) => {
  31  |   const login = new LoginPage(page);
  32  |   const nav = new NavigationPage(page);
  33  |   const accountSettings = new AccountSettingsPage(page);
  34  | 
  35  |   await login.goto();
  36  |   await login.login(
  37  |     data.validUsers[0].username,
  38  |     data.validUsers[0].password
  39  |   );
  40  | 
  41  |   await nav.openMyAccount();
  42  |   await accountSettings.fillPhoneNumber('398-225-9955');
  43  |   await expect(await accountSettings.getPhoneNumber()).toBe('398-225-9955');
  44  | 
  45  |   await accountSettings.saveChanges();
  46  | 
  47  |   await nav.openHome();
  48  |   await nav.openMyAccount();
  49  | 
> 50  |   await expect(await accountSettings.getPhoneNumber()).toBe('398-225-9955');
      |                                                        ^ Error: expect(received).toBe(expected) // Object.is equality
  51  | 
  52  | 
  53  | 
  54  |   
  55  | });
  56  | 
  57  | test('User session persists across navigation', async ({ page }) => {
  58  | 
  59  |   const login = new LoginPage(page);
  60  |   const nav = new NavigationPage(page);
  61  | 
  62  |   await login.goto();
  63  | 
  64  |   await login.login(
  65  |     data.validUsers[0].username,
  66  |     data.validUsers[0].password
  67  |   );
  68  | 
  69  |   await nav.openHome();
  70  | 
  71  |   await expect(
  72  |     page.locator(
  73  |       '[data-test="sidenav-user-full-name"]'
  74  |     )
  75  |   ).toBeVisible();
  76  | 
  77  |   await nav.openBankAccounts();
  78  | 
  79  |   await expect(
  80  |     page.locator(
  81  |       '[data-test="sidenav-user-full-name"]'
  82  |     )
  83  |   ).toBeVisible();
  84  | 
  85  |   await nav.openNotifications();
  86  | 
  87  |   await expect(
  88  |     page.locator(
  89  |       '[data-test="sidenav-user-full-name"]'
  90  |     )
  91  |   ).toBeVisible();
  92  | 
  93  | });
  94  | 
  95  | test('Sidebar drawer opens and closes with the toggle button', async ({ page }) => {
  96  |   const login = new LoginPage(page);
  97  |   const nav = new NavigationPage(page);
  98  | 
  99  |   await login.goto();
  100 |   await login.login(
  101 |     data.validUsers[0].username,
  102 |     data.validUsers[0].password
  103 |   );
  104 | 
  105 |   const drawerToggle = page.locator('button[aria-label="open drawer"]').first();
  106 |   const sidebarDrawer = page.locator('div[class*="MuiDrawer-paper"]');
  107 | 
  108 |   await expect(drawerToggle).toBeVisible();
  109 |   await expect(sidebarDrawer).toBeVisible();
  110 | 
  111 |   await drawerToggle.click();
  112 |   await expect(sidebarDrawer).toBeHidden();
  113 | 
  114 |   await drawerToggle.click();
  115 |   await expect(sidebarDrawer).toBeVisible();
  116 | });
```