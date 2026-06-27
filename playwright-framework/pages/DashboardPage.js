const WaitUtil = require('../utils/WaitUtil');
const Logger = require('../utils/Logger');

class DashboardPage {
  constructor(page) {
    this.page = page;

    this.userFullName = page.locator('[data-test="sidenav-user-full-name"]');
    this.balance = page.locator('[data-test="sidenav-user-balance"]');
    this.transactions = page.locator('[data-test="transaction-list"]');
  }

  async waitForLoad() {
    await WaitUtil.visible(this.userFullName);
    Logger.info('Dashboard loaded');
  }

  async getUserName() {
    return await this.userFullName.textContent();
  }

  async getBalance() {
    return await this.balance.textContent();
  }
}

module.exports = DashboardPage;