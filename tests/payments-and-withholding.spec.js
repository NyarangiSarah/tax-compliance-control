import { test, expect } from '@playwright/test';

test('shows withholding exception counts', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('2 records need attention')).toBeVisible();
  await expect(page.getByText('1 payroll rows need review')).toBeVisible();
});

test('reconciles a bank payment candidate', async ({ page }) => {
  await page.goto('/');
  const payment = page.locator('.payment-row').filter({ hasText: 'Revenue payment 0820' });
  await payment.getByRole('button', { name: 'Reconcile' }).click();
  await expect(page.locator('.toast')).toContainText('Tax payment reconciled');
  await expect(page.getByText(/Revenue payment 0820 reconciled/)).toBeVisible();
});

test('payment candidates show explicit balance difference', async ({ page }) => {
  await page.goto('/');
  const rows = page.locator('.payment-row');
  await expect(rows).toHaveCount(3);
  await expect(rows.first()).toContainText('difference');
});
