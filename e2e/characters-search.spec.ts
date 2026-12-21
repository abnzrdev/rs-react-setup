import { expect, test } from '@playwright/test';
import { page1Characters, page2Characters, searchRickCharacters } from './fixtures/mockCharacters';

test('submitting via Search button updates ?search=rick and resets page to 1', async ({ page }) => {
  await page.route('**/api/character**', async (route) => {
    const url = new URL(route.request().url());
    const name = url.searchParams.get('name');
    const pageParam = url.searchParams.get('page') ?? '1';

    if (name?.toLowerCase() === 'rick') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(searchRickCharacters),
      });
      return;
    }

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(pageParam === '2' ? page2Characters : page1Characters),
    });
  });

  await page.goto('/characters?page=2');

  const searchInput = page.getByLabel(/search/iu);
  await searchInput.fill('rick');
  await page.getByRole('button', { name: /^search$/iu }).click();

  await expect(page).toHaveURL(/search=rick/u);
  await expect(page).toHaveURL(/page=1/u);
  await expect(page.getByText('Rick Sanchez')).toBeVisible();
});

test('submitting via Enter updates ?search=rick and resets page to 1', async ({ page }) => {
  await page.route('**/api/character**', async (route) => {
    const url = new URL(route.request().url());
    const name = url.searchParams.get('name');

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(name?.toLowerCase() === 'rick' ? searchRickCharacters : page1Characters),
    });
  });

  await page.goto('/characters?page=2');

  const searchInput = page.getByLabel(/search/iu);
  await searchInput.fill('rick');
  await searchInput.press('Enter');

  await expect(page).toHaveURL(/search=rick/u);
  await expect(page).toHaveURL(/page=1/u);
});
