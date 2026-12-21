import { test, expect } from '@playwright/test';
import { character, response } from '../src/shared/constatnts/testMocks';

const morty = { ...character, id: 2, name: 'Morty Smith' };
const firstPageResponse = {
  ...response,
  info: { ...response.info, pages: 2 },
  results: [character, morty],
};
const secondPageResponse = { ...firstPageResponse, results: [morty] };

// Smoke test — verifies the app shell loads in the production preview.
// Detail-view coverage will be added once that route is implemented.
test('app loads the main navigation', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: /Home/iu })).toBeVisible();
});

test('pagination updates the URL and displays the next page', async ({ page }) => {
  await page.route('**/api/character**', async (route) => {
    const requestedPage = new URL(route.request().url()).searchParams.get('page');
    await route.fulfill({ json: requestedPage === '2' ? secondPageResponse : firstPageResponse });
  });

  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();
  await page.getByRole('button', { name: 'Next' }).click();

  await expect(page).toHaveURL(/page=2/u);
  await expect(page.getByRole('heading', { name: 'Morty Smith' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).not.toBeVisible();
});

test('search filters the visible characters', async ({ page }) => {
  await page.route('**/api/character**', async (route) => {
    const requestUrl = new URL(route.request().url());
    const search = requestUrl.searchParams.get('name');
    const requestedPage = requestUrl.searchParams.get('page');
    const result =
      search?.toLowerCase() === 'rick'
        ? { ...firstPageResponse, results: [character] }
        : requestedPage === '2'
          ? secondPageResponse
          : firstPageResponse;

    await route.fulfill({ json: result });
  });

  await page.goto('/?page=2');
  await expect(page.getByRole('heading', { name: 'Morty Smith' })).toBeVisible();

  await page.getByRole('textbox', { name: 'Search characters' }).fill('Rick');
  await page.getByRole('button', { name: 'Search' }).click();

  await expect(page).toHaveURL(/page=1/u);
  await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Morty Smith' })).not.toBeVisible();
});

test('unknown routes show the 404 page and a link back to the catalog', async ({ page }) => {
  await page.goto('/unknown-route');

  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Back to characters' })).toHaveAttribute('href', '/');
});
