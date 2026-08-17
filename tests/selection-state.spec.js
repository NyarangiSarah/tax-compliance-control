import { test, expect } from '@playwright/test';

test('selected transaction remains selected when filters temporarily hide it', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Invoice INV-7850' }).click();
  await expect(page.getByRole('heading', { name: 'Invoice INV-7850' })).toBeVisible();

  await page.getByLabel('Direction').selectOption('purchase');
  await expect(page.getByRole('button', { name: 'Invoice INV-7850' })).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Invoice INV-7850' })).toBeVisible();

  await page.getByLabel('Direction').selectOption('all');
  await expect(page.getByRole('button', { name: 'Invoice INV-7850' })).toBeVisible();
});

test('source refresh preserves stable selected transaction identity', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Invoice INV-7836' }).click();
  await expect(page.getByRole('heading', { name: 'Invoice INV-7836' })).toBeVisible();

  await page.getByRole('button', { name: 'Refresh period' }).click();
  await expect(page.getByText('Revision 1')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Invoice INV-7836' })).toBeVisible();
});
