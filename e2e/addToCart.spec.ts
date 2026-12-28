import test, { expect } from '@playwright/test';

test('item added to cart', async ({ page }) => {
  await page.goto('/');

  await page
    .getByRole('listitem')
    .filter({ hasText: 'Fjallraven - Foldsack No. 1' })
    .getByRole('button', { name: 'Add to cart' })
    .click();

  const badge = page.getByTestId('cart-badge-count');

  expect(badge).toHaveText('1 items');

  await page.goto('/cart');

  const listItem = page.getByRole('listitem').filter({ hasText: 'Fjallraven - Foldsack No. 1' });

  await expect(listItem).toBeVisible();
});
