// @ts-check
import { test, expect } from '@playwright/test';

test.describe('LedgerSummaryComponent', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ledgerSummary');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('renders Ledger Summary heading', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Ledger Summary' })).toBeVisible();
  });

  test('renders month and year date picker', async ({ page }) => {
    await expect(page.getByText('Select Month and Year')).toBeVisible();
  });

  test('renders a month input', async ({ page }) => {
    await expect(page.locator("input[type='month']")).toBeVisible();
  });

  test('renders ledger summary table', async ({ page }) => {
    await expect(page.locator('table')).toBeVisible();
  });

  test('changing month updates the view', async ({ page }) => {
    const input = page.locator("input[type='month']");
    await input.fill('2024-03');
    await expect(input).toHaveValue('2024-03');
  });
});
