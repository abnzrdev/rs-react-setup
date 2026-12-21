import { setTimeout } from 'node:timers/promises';
import { expect, test } from '@playwright/test';
import { page1Characters, rickDetail } from './fixtures/mockCharacters';

test.describe('Character detail panel', () => {
  test('opens beside the list with ID in URL, shows loading, and closes while keeping query params', async ({
    page,
  }) => {
    await page.route('**/api/character?*', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(page1Characters),
      });
    });

    await page.route('**/api/character/1', async (route) => {
      await setTimeout(150);
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(rickDetail),
      });
    });

    await page.goto('/characters?page=1&search=rick');

    await expect(page.getByRole('complementary', { name: /detail/iu })).toBeHidden();

    await page.getByRole('link', { name: /rick sanchez/iu }).click();

    await expect(page).toHaveURL(
      /\/characters\/1\?.*page=1.*search=rick|\/characters\/1\?.*search=rick.*page=1/u,
    );
    await expect(page.getByText(/loading/iu)).toBeVisible();

    const detailPanel = page.getByRole('complementary', { name: /detail/iu });
    await expect(detailPanel).toBeVisible();
    await expect(detailPanel.getByRole('heading', { name: /rick sanchez/iu })).toBeVisible();

    await detailPanel.getByRole('button', { name: /close/iu }).click();

    await expect(detailPanel).toBeHidden();
    await expect(page).toHaveURL(
      /\/characters\?.*page=1.*search=rick|\/characters\?.*search=rick.*page=1/u,
    );
  });
});
