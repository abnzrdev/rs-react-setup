import { expect, test } from '@playwright/test';
import { page1Characters, page2Characters } from './fixtures/mockCharacters';

test.describe('Characters pagination', () => {
  test('navigates to page 2, updates items, and restores page 1 on browser Back', async ({
    page,
  }) => {
    await page.route('**/api/character**', async (route) => {
      const url = new URL(route.request().url());
      const pageParam = url.searchParams.get('page') ?? '1';

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(pageParam === '2' ? page2Characters : page1Characters),
      });
    });

    await page.goto('/characters?page=1');

    await expect(page.getByText('Rick Sanchez')).toBeVisible();
    await expect(page.getByText('Summer Smith')).toBeHidden();

    await page.getByRole('button', { name: /next/iu }).click();

    await expect(page).toHaveURL(/page=2/u);
    await expect(page.getByText('Summer Smith')).toBeVisible();
    await expect(page.getByText('Rick Sanchez')).toBeHidden();

    await page.goBack();

    await expect(page).toHaveURL(/page=1/u);
    await expect(page.getByText('Rick Sanchez')).toBeVisible();
  });
});
