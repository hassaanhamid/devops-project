class NavigationPage {
  constructor(page) {
    this.page = page;

    this.home = page.locator('[data-test="sidenav-home"]');
    this.myAccount = page.locator('[data-test="sidenav-user-settings"]');
    this.bankAccounts = page.locator('[data-test="sidenav-bankaccounts"]');
    this.notifications = page.locator('[data-test="sidenav-notifications"]');
    this.logoutBtn = page.locator('[data-test="sidenav-signout"]');
  }

  async openHome() {
    await this.home.click();
    console.log('[INFO] Opened Home');
  }

  async openMyAccount() {
    await this.myAccount.click();
    console.log('[INFO] Opened My Account');
  }

  async openBankAccounts() {
    await this.bankAccounts.click();
    console.log('[INFO] Opened Bank Accounts');
  }

  async openNotifications() {
    await this.notifications.click();
    console.log('[INFO] Opened Notifications');
  }

  async logout() {
    await this.logoutBtn.click();
    console.log('[INFO] Logged out');
  }
}

module.exports = NavigationPage;