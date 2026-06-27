const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  try {
    await page.goto('http://localhost:3000/signin', { timeout: 20000 });
    await page.locator("input[name='username'], input[type='text']").first().fill('Heath93');
    await page.locator("input[name='password'], input[type='password']").first().fill('s3cret');
    await page.locator('[data-test="signin-submit"]').click();
    await page.waitForLoadState('networkidle');
    const toggle = page.locator('button[aria-label="open drawer"], button[aria-label="close drawer"]').first();
    console.log('toggle count:', await toggle.count());
    console.log('label before:', await toggle.getAttribute('aria-label'));
    const drawer = page.locator('div[class*="MuiDrawer-paper"]');
    console.log('drawer visible before:', await drawer.isVisible());
    await toggle.click();
    await page.waitForTimeout(1000);
    console.log('label after click:', await toggle.getAttribute('aria-label'));
    console.log('drawer visible after:', await drawer.isVisible());
    await toggle.click();
    await page.waitForTimeout(1000);
    console.log('label after second click:', await toggle.getAttribute('aria-label'));
    console.log('drawer visible after second:', await drawer.isVisible());
  } catch (err) {
    console.error('ERROR', err);
  } finally {
    await browser.close();
  }
})();
