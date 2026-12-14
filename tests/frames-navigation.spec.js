const { test, expect } = require('@playwright/test');

test('navigate to the Frames documentation in Python', async ({ page }) => {
  try {
    await page.goto('https://playwright.dev/docs/intro');

    await page.getByRole('button', { name: 'Node.js', exact: true }).click();
    await page.getByRole('link', { name: 'Python', exact: true }).click();

    await page.getByRole('button', { name: 'Search (Control+k)', exact: true }).click();
    await page.getByRole('searchbox', { name: 'Search', exact: true }).fill('Frames');
    await page.getByRole('option', { name: 'Frames', exact: true }).click();

    await expect(page).toHaveURL(/\/python\/docs\/frames\/?$/);
    await expect(
      page.getByRole('heading', { name: 'Frames', exact: true, level: 1 }),
    ).toBeVisible();

    console.log('SUCCESS: Navigated to the Python Frames documentation page.');
  } catch (error) {
    console.error('FAILURE: Could not navigate to the Python Frames documentation page.', error);
    throw error;
  }
});
