import { test, expect } from '@playwright/test';

test('renders the active filing period and liability overview', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Northstar Trading Cooperative' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Liability overview' })).toBeVisible();
  await expect(page.getByLabel('Filing period')).toHaveValue('2026-08');
  await expect(page.getByText('Revision 0')).toBeVisible();
});

test('manual refresh advances the source revision', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Refresh period' }).click();
  await expect(page.getByText('Revision 1')).toBeVisible();
});

test('changing periods records an audit event', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Filing period').selectOption('2026-07');
  await expect(page.getByText(/Opened 2026-07 filing period/)).toBeVisible();
});
