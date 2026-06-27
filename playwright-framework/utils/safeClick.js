async function safeClick(locator, timeout = 5000) {
  await locator.waitFor({ state: 'visible', timeout });

  const isEnabled = await locator.isEnabled();

  if (!isEnabled) {
    console.log('[SAFE CLICK] Element disabled — skipping click');
    return;
  }

  await locator.click();
}

module.exports = safeClick;