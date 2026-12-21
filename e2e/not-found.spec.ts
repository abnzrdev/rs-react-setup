import { expect, test } from '@playwright/test';

test.describe('Not Found route', () => {
  test('renders 404 heading and navigates back via return link', async ({ page }) => {
    await page.goto('/unknown-route');

    await expect(page.getByRole('heading', { name: /404/iu })).toBeVisible();

    await page.getByRole('link', { name: 'Return to characters', exact: true }).click();

    await expect(page).toHaveURL(/\/characters/u);
  });
});
