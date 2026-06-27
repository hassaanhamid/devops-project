# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: loginB.spec.js >> Login B Tests >> Auth - protected page redirects unauthenticated user to signin
- Location: tests/loginB.spec.js:44:3

# Error details

```
Error: page.goto: net::ERR_SSL_PROTOCOL_ERROR at http://app:3000/dashboard
Call log:
  - navigating to "http://app:3000/dashboard", waiting until "load"

```

# Test source

```ts
  1  | require('./hooks');
  2  | const { test, expect } = require('@playwright/test');
  3  | 
  4  | const LoginPage = require('../pages/LoginPage');
  5  | const DataParser = require('../utils/DataParser');
  6  | 
  7  | const data = DataParser.read('./testData/loginData.json');
  8  | 
  9  | test.describe('Login B Tests', () => {
  10 |   test('Login - missing username prevents sign-in', async ({ page }) => {
  11 |     const login = new LoginPage(page);
  12 | 
  13 |     await login.goto();
  14 |     await login.login('', data.validUsers[0].password);
  15 | 
  16 |     const submitButton = page.locator('[data-test="signin-submit"]');
  17 |     await expect(submitButton).toBeDisabled();
  18 |     await expect(page).toHaveURL(/signin/);
  19 |   });
  20 | 
  21 |   test('Login - missing password prevents sign-in', async ({ page }) => {
  22 |     const login = new LoginPage(page);
  23 | 
  24 |     await login.goto();
  25 |     await login.login(data.validUsers[0].username, '');
  26 | 
  27 |     const submitButton = page.locator('[data-test="signin-submit"]');
  28 |     await expect(submitButton).toBeDisabled();
  29 |     await expect(page).toHaveURL(/signin/);
  30 |   });
  31 | 
  32 |   test('Login - credentials with surrounding whitespace are rejected', async ({ page }) => {
  33 |     const login = new LoginPage(page);
  34 |     const username = ` ${data.validUsers[0].username} `;
  35 |     const password = ` ${data.validUsers[0].password} `;
  36 | 
  37 |     await login.goto();
  38 |     await login.login(username, password);
  39 | 
  40 |     await expect(page).toHaveURL(/signin/);
  41 |     await expect(page.locator('[data-test="signin-submit"]')).toBeVisible();
  42 |   });
  43 | 
  44 |   test('Auth - protected page redirects unauthenticated user to signin', async ({ page }) => {
> 45 |     await page.goto('/dashboard');
     |                ^ Error: page.goto: net::ERR_SSL_PROTOCOL_ERROR at http://app:3000/dashboard
  46 | 
  47 |     await expect(page).toHaveURL(/signin/);
  48 |     await expect(page.locator('[data-test="signin-submit"]')).toBeVisible();
  49 |   });
  50 | });
  51 | 
```