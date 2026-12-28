import test, { expect } from '@playwright/test';

test('items quantity changed in the cart', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByTestId('cart-badge-count')).toHaveCount(0);

  await page
    .getByRole('listitem')
    .filter({ hasText: 'Fjallraven - Foldsack No. 1' })
    .getByRole('button', { name: 'Add to cart' })
    .click();

  await expect(page.getByTestId('cart-badge-count')).toHaveText('1 items');

  await page
    .getByRole('listitem')
    .filter({ hasText: 'Fjallraven - Foldsack No. 1' })
    .getByRole('button', {
      name: 'Increase Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops quantity',
    })
    .click();

  await expect(page.getByTestId('cart-badge-count')).toHaveText('2 items');

  await page.goto('/cart');

  await page
    .getByRole('listitem')
    .filter({ hasText: 'Fjallraven - Foldsack No. 1' })
    .getByRole('button', {
      name: 'Increase quantity of Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
    })
    .click();

  await expect(page.getByTestId('cart-badge-count')).toHaveText('3 items');
});
