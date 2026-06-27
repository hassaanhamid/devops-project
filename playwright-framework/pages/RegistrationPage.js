const WaitUtil = require('../utils/WaitUtil');
const Logger = require('../utils/Logger');

class RegistrationPage {
  constructor(page) {
    this.page = page;

    // 
    // These are text inputs in the registration form
    const allInputs = page.locator('input[type="text"], input:not([type]), input[type="password"]');
    
    this.firstNameInput = allInputs.nth(0);    
    this.lastNameInput = allInputs.nth(1);     
    this.usernameInput = allInputs.nth(2);     
    this.passwordInput = allInputs.nth(3);     
    this.confirmPasswordInput = allInputs.nth(4); // Second password input

    // 
    this.signUpButton = page.locator('button:has-text("SIGN UP")');

    // 
    this.signInLink = page.locator('a:has-text("Sign In")');

    // Success indicator
    this.dashboardIndicator = page.locator('[data-test="sidenav-user-full-name"]');
  }

  async goto() {
    await this.page.goto('/signup');
    Logger.info('Navigated to registration page');
  }

  async register(firstName, lastName, username, password, confirmPassword) {
    await WaitUtil.visible(this.firstNameInput);

    await this.firstNameInput.fill(firstName || '');
    await this.lastNameInput.fill(lastName || '');
    await this.usernameInput.fill(username || '');
    await this.passwordInput.fill(password || '');
    await this.confirmPasswordInput.fill(confirmPassword || '');

    Logger.info(`Attempting registration for user: ${username}`);

    
    if (!(await this.signUpButton.isDisabled())) {
      await this.signUpButton.click();
    } else {
      Logger.info('Sign-up button disabled (invalid input)');
    }
  }
}

module.exports = RegistrationPage;
