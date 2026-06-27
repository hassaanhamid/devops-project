const WaitUtil = require('../utils/WaitUtil');
const Logger = require('../utils/Logger');

class AccountSettingsPage {
  constructor(page) {
    this.page = page;
    this.phoneNumberInput = page.locator('#user-settings-phoneNumber-input');
    this.saveButton = page.locator('button:has-text("Save")').first();
  }

  async waitForPhoneNumberInput() {
    await WaitUtil.visible(this.phoneNumberInput);
  }

  async fillPhoneNumber(phoneNumber) {
    await this.waitForPhoneNumberInput();
    await this.phoneNumberInput.fill(phoneNumber);
    Logger.info(`Set account phone number to ${phoneNumber}`);
  }

  async saveChanges() {
    await WaitUtil.visible(this.saveButton);
    await this.saveButton.click();
    Logger.info('Saved account settings');
  }

  async getPhoneNumber() {
    await this.waitForPhoneNumberInput();
    return this.phoneNumberInput.inputValue();
  }
}

module.exports = AccountSettingsPage;
