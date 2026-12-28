import test, { expect } from '@playwright/test';

test('item deleted from cart', async ({ page }) => {
  await page.goto('/');

  await page
    .getByRole('listitem')
    .filter({ hasText: 'Fjallraven - Foldsack No. 1' })
    .getByRole('button', { name: 'Add to cart' })
    .click();

  await page
    .getByRole('listitem')
    .filter({ hasText: 'Mens Casual Premium Slim Fit T-Shirts' })
    .getByRole('button', { name: 'Add to cart' })
    .click();

  await expect(page.getByTestId('cart-badge-count')).toHaveText('2 items');

  await page.goto('/cart');

  await expect(
    page.getByRole('listitem').filter({ hasText: 'Fjallraven - Foldsack No. 1' }),
  ).toBeVisible();

  await expect(
    page.getByRole('listitem').filter({ hasText: 'Mens Casual Premium Slim Fit T-Shirts' }),
  ).toBeVisible();

  await page
    .getByRole('listitem')
    .filter({ hasText: 'Fjallraven - Foldsack No. 1' })
    .getByRole('button', { name: 'Remove' })
    .click();

  await expect(
    page.getByRole('listitem').filter({ hasText: 'Fjallraven - Foldsack No. 1' }),
  ).not.toBeVisible();

  await expect(
    page.getByRole('listitem').filter({ hasText: 'Mens Casual Premium Slim Fit T-Shirts' }),
  ).toBeVisible();

  await page.goto('/');

  await expect(page.getByTestId('cart-badge-count')).toHaveText('1 items');
});
