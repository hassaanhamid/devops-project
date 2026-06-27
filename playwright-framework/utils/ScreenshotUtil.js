const fs = require('fs');

class ScreenshotUtil {

  static async capture(page, testName) {

    const dir = './screenshots';

    // ensure directory exists
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir);
    }

    // sanitize filename  (for Windows paths -  IMPORTANT???)
    const safeName = testName
      .replace(/[^a-zA-Z0-9-_]/g, '_')
      .substring(0, 80);

    const filePath = `${dir}/${Date.now()}-${safeName}.png`;

    await page.screenshot({
      path: filePath,
      fullPage: true
    });

    return filePath;
  }

}

module.exports = ScreenshotUtil;