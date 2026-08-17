import { test, expect } from '@playwright/test';

test('filters transaction review rows by counterparty', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Search transactions').fill('Cedar Retail');
  await expect(page.getByText('5 of 30')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Invoice INV-7801' })).toBeVisible();
});

test('persists transaction status filter after reload', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Status').selectOption('review');
  await expect(page.getByText('5 of 30')).toBeVisible();
  await page.reload();
  await expect(page.getByLabel('Status')).toHaveValue('review');
  await expect(page.getByText('5 of 30')).toBeVisible();
});

test('selecting a row opens its reconciliation details', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Invoice INV-7850' }).click();
  await expect(page.getByRole('heading', { name: 'Invoice INV-7850' })).toBeVisible();
  await expect(page.locator('.review-panel')).toContainText('Cedar Retail');
});
