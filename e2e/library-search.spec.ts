import { expect, test } from '@playwright/test';

test.describe('Library & Search', () => {
  test('creates a custom reading list on /library', async ({ page }) => {
    await page.goto('/library');
    await page.getByRole('button', { name: 'New list' }).click();
    await page.getByPlaceholder('e.g. Distributed Systems').fill('E2E Reading List');
    await page.getByRole('button', { name: 'Create' }).click();
    await expect(page.getByText('E2E Reading List')).toBeVisible();
  });
});
