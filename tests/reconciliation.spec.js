import { test, expect } from '@playwright/test';

test('saves reconciliation evidence and resolves a review item', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Bill BL-4412' })).toBeVisible();
  const note = page.getByLabel('Reconciliation note');
  await note.fill('Supporting classification record checked against the ledger source.');
  await page.getByRole('button', { name: 'Save reconciliation' }).click();
  await expect(page.locator('.toast')).toContainText('reconciliation saved');
  await expect(page.getByText('Note saved')).toBeVisible();
});

test('matched transaction can be returned to review', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Invoice INV-7801' }).click();
  await page.getByRole('button', { name: 'Return to review' }).click();
  await expect(page.locator('.toast')).toContainText('returned to review');
  await expect(page.getByRole('heading', { name: 'Invoice INV-7801' })).toBeVisible();
});

test('empty evidence cannot be saved', async ({ page }) => {
  await page.goto('/');
  const note = page.getByLabel('Reconciliation note');
  await note.fill(' ');
  await expect(page.getByRole('button', { name: 'Save reconciliation' })).toBeDisabled();
});
