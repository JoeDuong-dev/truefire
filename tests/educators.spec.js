// playwright-marty-friedman.js
const { test, expect } = require('@playwright/test');

test('Navigate to Marty Friedman educator page', async ({ page }) => {
  // Go to the page
  await page.goto('https://truefire.com/online-guitar-lessons-cc');

  // Wait for and click the link
  await page.waitForSelector('a[href="/educators"] >> text=Marty Friedman');
  await page.click('a[href="/educators"] >> text=Marty Friedman');

  // Wait until URL changes to the expected page
  await page.waitForURL('https://truefire.com/educators', { timeout: 10000 });

  // Assertion
  await expect(page).toHaveURL('https://truefire.com/educators');
  console.log('✅ Successfully navigated to the Educators page.');
});