import test, { expect } from '@playwright/test';

test('theme toggle', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Switch to dark theme' }).click();

  await expect(page.locator('html[data-theme]')).toHaveAttribute('data-theme', 'dark');
});
