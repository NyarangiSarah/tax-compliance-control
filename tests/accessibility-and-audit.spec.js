import { test, expect } from '@playwright/test';

test('skip link exposes keyboard route to main controls', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to tax controls' });
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main-content')).toBeVisible();
});

test('readiness includes non-color status text', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Resolve the remaining checks before final filing review.')).toBeVisible();
  await expect(page.getByText('Transaction exceptions cleared')).toBeVisible();
});

test('audit activity can be filtered to payments', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Filter activity').selectOption('payment');
  await expect(page.getByText('Tax reserve payment PAY-1181 confirmed.')).toBeVisible();
  await expect(page.getByText('August transaction review opened.')).toHaveCount(0);
});
