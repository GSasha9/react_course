import test, { expect } from '@playwright/test';

test('cart persists across navigation', async ({ page }) => {
  await page.goto('/');

  const productName = 'Fjallraven - Foldsack No. 1';

  await page
    .getByRole('listitem')
    .filter({ hasText: productName })
    .getByRole('button', { name: 'Add to cart' })
    .click();

  const badge = page.getByTestId('cart-badge-count');
  await expect(badge).toHaveText('1 items');

  await page.goto('/cart');

  let product = page.getByRole('listitem').filter({ hasText: productName });

  await expect(product).toBeVisible();

  await page.goto('/');

  await expect(badge).toHaveText('1 items');

  await page.goto('/cart');

  product = page.getByRole('listitem').filter({ hasText: productName });

  await expect(product).toBeVisible();
});
