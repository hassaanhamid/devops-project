console.log("[ HOOKS FILE LOADED ]");

const { test } = require('@playwright/test');

const ScreenshotUtil = require('../utils/ScreenshotUtil');
const Logger = require('../utils/Logger');
// const { allure } = require('allure-playwright'); // optional (for possible safe future use)

/*
  GLOBAL SETUP
 */

test.beforeAll(async () => {
  Logger.info('==============================');
  Logger.info('TEST SUITE STARTING (beforeAll)');
  Logger.info('==============================');

  Logger.info('HOOK ACTIVE → beforeAll executed');
});


/*
  BEFORE EACH TEST
 */

test.beforeEach(async ({ page }, testInfo) => {

  Logger.info(`STARTING TEST: ${testInfo.title}`);
  Logger.info(`HOOK ACTIVE → beforeEach for ${testInfo.title}`);

  
  // optional : clean state if app is sticky between tests
  // await page.goto('/');

});


/*
 AFTER EACH TEST
 */

test.afterEach(async ({ page }, testInfo) => {

  const failed = testInfo.status !== testInfo.expectedStatus;

  const isNegative =
    Array.isArray(testInfo.annotations) &&
    testInfo.annotations.some(a => a.type === 'negative');

  

  //-----
  // FAILURE HANDLING
  
  if (failed) {

    Logger.error(`FAILED: ${testInfo.title}`);

    if (page) {
      const screenshotPath =
        await ScreenshotUtil.capture(
          page,
          `FAILED-${testInfo.title.replace(/[^a-zA-Z0-9]/g, '_')}`
        );

      await testInfo.attach('Failure Screenshot', {
        path: screenshotPath,
        contentType: 'image/png'
      });

      Logger.info(`Screenshot saved: ${screenshotPath}`);
    }

    return;
  }

  // 
  // NEGATIVE TEST HANDLING
  //
  if (isNegative) {

    Logger.info(`NEGATIVE TEST: ${testInfo.title}`);

    if (page) {
      const screenshotPath =
        await ScreenshotUtil.capture(
          page,
          `NEGATIVE-${testInfo.title.replace(/[^a-zA-Z0-9]/g, '_')}`
        );

      await testInfo.attach('Negative Test Screenshot', {
        path: screenshotPath,
        contentType: 'image/png'
      });
    }
  }

  Logger.info(`HOOK ACTIVE → afterEach for ${testInfo.title}`);
});


//
// GLOBAL TEARDOWN
//
test.afterAll(async () => {
  Logger.info('==============================');
  Logger.info('TEST SUITE FINISHED (afterAll)');
  Logger.info('==============================');

  Logger.info('HOOK ACTIVE → afterAll executed');
});