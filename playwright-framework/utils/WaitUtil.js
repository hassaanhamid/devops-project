class WaitUtil {

  static async visible(locator) {
    await locator.waitFor({
      state: 'visible'
    });
  }

  static async hidden(locator) {
    await locator.waitFor({
      state: 'hidden'
    });
  }

  static async enabled(locator) {
    await locator.waitFor({
      state: 'attached'
    });
  }

  static async timeout(ms) {
    await new Promise(
      r => setTimeout(r, ms)
    );
  }

}

module.exports = WaitUtil;