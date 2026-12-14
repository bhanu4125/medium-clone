import { expect, test } from '@playwright/test';

test.describe('Feed and Multi-Clap flows', () => {
  test('switches For you / Featured tabs and filters by topic', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('tab', { name: 'Featured' }).click();
    await expect(page.getByRole('tab', { name: 'Featured' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await page.getByRole('button', { name: 'Programming' }).click();
    await expect(page.getByRole('button', { name: 'Programming' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });
});
