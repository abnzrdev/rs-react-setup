import { expect, test } from '@playwright/test';

test('mini-shop core journeys', async ({ page }) => {
  await page.goto('/');

  const addButtons = page.getByRole('button', { name: /add to cart/iu });
  await addButtons.first().click();
  await expect(page.getByTestId('header-cart-count')).toHaveText('Cart: 1');

  await page.getByRole('button', { name: /increase quantity/iu }).click();
  await expect(page.getByTestId('header-cart-count')).toHaveText('Cart: 2');

  await page.getByRole('button', { name: /architecture/iu }).click();
  await expect(page.getByRole('heading', { name: /context vs\. store rationale/iu })).toBeVisible();
  await expect(page.getByTestId('header-cart-count')).toHaveText('Cart: 2');

  await page.reload();
  await expect(page.getByTestId('header-cart-count')).toHaveText('Cart: 2');

  await page.getByRole('button', { name: /theme:/iu }).click();
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.theme)).toBe('dark');
});
