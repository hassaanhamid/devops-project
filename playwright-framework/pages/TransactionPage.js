class TransactionPage {
  constructor(page, logger) {
    this.page = page;
    this.logger = logger;

    this.amountInput = page.locator('[data-test="transaction-create-amount-input"] input');
    this.noteInput = page.locator('[data-test="transaction-create-description-input"] input');

    // keep root locator, to handle different inputs
    this.searchInput = page.locator('[data-test="user-list-search-input"]');
    this.userResults = page.locator('[data-test^="user-list-item"]');

    this.submitBtn = page.locator('[data-test="transaction-create-submit-payment"]');
    this.cancelBtn = page.locator('[data-test="transaction-create-cancel"]');
    this.createAnotherBtn = page.locator('button:has-text("Create Another Transaction")');
    this.transactionFormAnchor = page.locator('[data-test="user-list-search-input"], [data-test="transaction-create-amount-input"] input');
  }

  async openNewTransaction() {
    this.logger?.info('Opening new transaction');
    await this.page.click('[data-test="nav-top-new-transaction"]');
    await this.waitForTransactionForm();
  }

  async waitForTransactionForm() {
    await this.transactionFormAnchor.first().waitFor({ state: 'visible', timeout: 5000 });
  }

  async createAnotherTransaction() {
    this.logger?.info('Clicking create another transaction button');
    const visible = await this.createAnotherBtn.isVisible().catch(() => false);
    if (!visible) return false;

    await this.createAnotherBtn.click();
    await this.waitForTransactionForm();
    return true;
  }

  async enterAmount(amount) {
    this.logger?.info(`Enter amount: ${amount}`);

    await this.amountInput.waitFor({ state: 'visible' });
    await this.amountInput.click();
    await this.amountInput.fill('');

    if (amount !== '') {
      await this.amountInput.fill(String(amount));
    }
  }

  async enterNote(note) {
    this.logger?.info(`Enter note: ${note}`);

    await this.noteInput.waitFor({ state: 'visible' });
    await this.noteInput.click();
    await this.noteInput.fill('');

    if (note !== '') {
      await this.noteInput.fill(note);
    }
  }

  async sendPayment() {
    this.logger?.info('Send payment');

    await this.submitBtn.waitFor({ state: 'visible' });

    const enabled = await this.submitBtn.isEnabled().catch(() => false);
    if (!enabled) return false;

    await this.submitBtn.click();
    return true;
  }

  async selectUser(username) {
    this.logger?.info(`Selecting user: ${username}`);
    
    // Get the actual input element within the search container
    const searchInputElement = this.searchInput.locator('input').first();
    
    //search area is visible
    await this.searchInput.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
    
    // find and fill the input directly, if fail, fallback to keyboard
    try {
      await searchInputElement.waitFor({ state: 'visible', timeout: 2000 });
      await searchInputElement.fill('');
      await searchInputElement.fill(String(username));
    } catch (e) {
      // Fallback: use keyboard input
      await this.searchInput.click({ timeout: 2000 }).catch(() => {});
      await this.page.keyboard.press('Control+A');
      await this.page.keyboard.press('Backspace');
      await this.page.keyboard.type(String(username));
    }
    
    await this.page.waitForTimeout(500);

    const count = await this.userResults.count();
    if (count === 0) return false;

    await this.userResults.first().click();
    return true;
  }

  async cancelTransaction() {
    this.logger?.info('Cancel transaction');
    // click the cancel button, if fail, fallback to Esape-key if not present
    try {
      await this.cancelBtn.waitFor({ state: 'visible', timeout: 3000 });
      await this.cancelBtn.click();
    } catch (e) {
      this.logger?.info('Cancel button not visible, sending Escape');
      await this.page.keyboard.press('Escape').catch(() => {});
    }
  }
}

module.exports = TransactionPage;