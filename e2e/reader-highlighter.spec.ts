import { expect, test } from '@playwright/test';

test.describe('Article Reader, Highlighter & Audio', () => {
  test('opens AudioPlayer and MarginNotesDrawer on article page', async ({ page }) => {
    await page.goto('/p/designing-dark-editorial-interfaces-that-breathe');
    await page.getByRole('button', { name: 'Listen to story' }).click();
    await expect(page.getByRole('region', { name: 'Audio article player' })).toBeVisible();
    await page.getByRole('button', { name: 'Open margin notes' }).click();
    await expect(page.getByRole('dialog', { name: 'Margin notes' })).toBeVisible();
  });
});
