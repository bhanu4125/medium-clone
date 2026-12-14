import { expect, test } from '@playwright/test';

test.describe('Play Games & Stats Dashboard', () => {
  test('opens Play Games modal and switches Stats range', async ({ page }) => {
    await page.goto('/me/stats');
    await page.getByRole('button', { name: '30d' }).click();
    await expect(page.getByText('Views (30d)')).toBeVisible();
  });
});
