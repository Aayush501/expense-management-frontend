// @ts-check
import { test, expect } from '@playwright/test';

test.describe('LedgerSummaryTable', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ledgerSummary');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('renders Ledger Summary heading', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Ledger Summary' })).toBeVisible();
  });

  test('renders a table', async ({ page }) => {
    await expect(page.locator('table')).toBeVisible();
  });

  test('table has Total column header', async ({ page }) => {
    await expect(page.getByRole('columnheader', { name: 'Total' })).toBeVisible();
  });

  test('table has Credit row label', async ({ page }) => {
    await expect(page.getByRole('cell', { name: 'Credit', exact: true })).toBeVisible();
  });

  test('table has Debit row label', async ({ page }) => {
    await expect(page.getByRole('cell', { name: 'Debit', exact: true })).toBeVisible();
  });

  test('table has Net Credit|Debit row label', async ({ page }) => {
    await expect(page.getByRole('cell', { name: 'Net Credit|Debit' })).toBeVisible();
  });

  test('renders month/year date picker', async ({ page }) => {
    await expect(page.locator('input[type="month"]')).toBeVisible();
  });
});
