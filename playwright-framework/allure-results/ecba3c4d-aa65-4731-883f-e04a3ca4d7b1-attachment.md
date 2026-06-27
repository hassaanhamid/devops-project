# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Registration.spec.js >> Registration Tests >> Valid Registration - New User
- Location: tests/Registration.spec.js:14:3

# Error details

```
Error: page.goto: net::ERR_SSL_PROTOCOL_ERROR at http://app:3000/signup
Call log:
  - navigating to "http://app:3000/signup", waiting until "load"

```

# Test source

```ts
  1  | const WaitUtil = require('../utils/WaitUtil');
  2  | const Logger = require('../utils/Logger');
  3  | 
  4  | class RegistrationPage {
  5  |   constructor(page) {
  6  |     this.page = page;
  7  | 
  8  |     // 
  9  |     // These are text inputs in the registration form
  10 |     const allInputs = page.locator('input[type="text"], input:not([type]), input[type="password"]');
  11 |     
  12 |     this.firstNameInput = allInputs.nth(0);    
  13 |     this.lastNameInput = allInputs.nth(1);     
  14 |     this.usernameInput = allInputs.nth(2);     
  15 |     this.passwordInput = allInputs.nth(3);     
  16 |     this.confirmPasswordInput = allInputs.nth(4); // Second password input
  17 | 
  18 |     // 
  19 |     this.signUpButton = page.locator('button:has-text("SIGN UP")');
  20 | 
  21 |     // 
  22 |     this.signInLink = page.locator('a:has-text("Sign In")');
  23 | 
  24 |     // Success indicator
  25 |     this.dashboardIndicator = page.locator('[data-test="sidenav-user-full-name"]');
  26 |   }
  27 | 
  28 |   async goto() {
> 29 |     await this.page.goto('/signup');
     |                     ^ Error: page.goto: net::ERR_SSL_PROTOCOL_ERROR at http://app:3000/signup
  30 |     Logger.info('Navigated to registration page');
  31 |   }
  32 | 
  33 |   async register(firstName, lastName, username, password, confirmPassword) {
  34 |     await WaitUtil.visible(this.firstNameInput);
  35 | 
  36 |     await this.firstNameInput.fill(firstName || '');
  37 |     await this.lastNameInput.fill(lastName || '');
  38 |     await this.usernameInput.fill(username || '');
  39 |     await this.passwordInput.fill(password || '');
  40 |     await this.confirmPasswordInput.fill(confirmPassword || '');
  41 | 
  42 |     Logger.info(`Attempting registration for user: ${username}`);
  43 | 
  44 |     
  45 |     if (!(await this.signUpButton.isDisabled())) {
  46 |       await this.signUpButton.click();
  47 |     } else {
  48 |       Logger.info('Sign-up button disabled (invalid input)');
  49 |     }
  50 |   }
  51 | }
  52 | 
  53 | module.exports = RegistrationPage;
  54 | 
```