const WaitUtil = require('../utils/WaitUtil');
const Logger = require('../utils/Logger');

class LoginPage {
  constructor(page) {
    this.page = page;

    // real inputs
    this.username = page.locator('input[name="username"], input[type="text"]').first();
    this.password = page.locator('input[name="password"], input[type="password"]').first();

    this.signInButton = page.locator('[data-test="signin-submit"]');
  }

  async goto() {
    await this.page.goto('/signin');
    Logger.info('Navigated to login page');
  }

  async login(username, password) {
    await WaitUtil.visible(this.username);

    await this.username.fill(username || '');
    await this.password.fill(password || '');

    Logger.info(`Attempting login for ${username}`);

    // clickable only if enabled
    if (!(await this.signInButton.isDisabled())) {
      await this.signInButton.click();
    } else {
      Logger.info('Sign-in button disabled (invalid input)');
    }
  }
}

module.exports = LoginPage;