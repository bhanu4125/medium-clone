import { expect, test } from '@playwright/test';

test.describe('Rich Block Editor & Publish', () => {
  test('writes title, creates block, and opens publish modal', async ({ page }) => {
    await page.goto('/new-story');
    await page.getByLabel('Story title').fill('Playwright Verified Story');
    await page.getByLabel('Story block').first().fill('Opening editorial paragraph.');
    await page.getByRole('button', { name: 'Publish' }).click();
    await expect(page.getByText('Story Preview')).toBeVisible();
  });
});
