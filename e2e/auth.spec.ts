import { expect, test } from '@playwright/test';

test.describe('Authentication flows', () => {
  test('opens Sign in modal and switches to Join Medium', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page.getByText('Welcome back.')).toBeVisible();
    await page.getByRole('button', { name: 'Create one' }).click();
    await expect(page.getByText('Join Medium.')).toBeVisible();
  });
});
