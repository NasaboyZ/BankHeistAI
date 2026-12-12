import { expect, test } from '@playwright/test';

test('landing page is available', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Bank Heist AI/i);
  await expect(page.getByRole('link', { name: /Schicht starten/i }).first()).toBeVisible();
});
