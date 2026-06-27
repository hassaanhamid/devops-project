# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: navigationB.spec.js >> Navigation B - user can switch between Bank Accounts, Notifications, and Home without errors
- Location: tests/navigationB.spec.js:37:1

# Error details

```
Error: page.goto: net::ERR_SSL_PROTOCOL_ERROR at http://app:3000/signin
Call log:
  - navigating to "http://app:3000/signin", waiting until "load"

```

# Test source

```ts
  1  | const WaitUtil = require('../utils/WaitUtil');
  2  | const Logger = require('../utils/Logger');
  3  | 
  4  | class LoginPage {
  5  |   constructor(page) {
  6  |     this.page = page;
  7  | 
  8  |     // real inputs
  9  |     this.username = page.locator('input[name="username"], input[type="text"]').first();
  10 |     this.password = page.locator('input[name="password"], input[type="password"]').first();
  11 | 
  12 |     this.signInButton = page.locator('[data-test="signin-submit"]');
  13 |   }
  14 | 
  15 |   async goto() {
> 16 |     await this.page.goto('/signin');
     |                     ^ Error: page.goto: net::ERR_SSL_PROTOCOL_ERROR at http://app:3000/signin
  17 |     Logger.info('Navigated to login page');
  18 |   }
  19 | 
  20 |   async login(username, password) {
  21 |     await WaitUtil.visible(this.username);
  22 | 
  23 |     await this.username.fill(username || '');
  24 |     await this.password.fill(password || '');
  25 | 
  26 |     Logger.info(`Attempting login for ${username}`);
  27 | 
  28 |     // clickable only if enabled
  29 |     if (!(await this.signInButton.isDisabled())) {
  30 |       await this.signInButton.click();
  31 |     } else {
  32 |       Logger.info('Sign-in button disabled (invalid input)');
  33 |     }
  34 |   }
  35 | }
  36 | 
  37 | module.exports = LoginPage;
```