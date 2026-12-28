// @ts-check
import { test, expect } from '@playwright/test';

async function selectBank(page, bankName) {
  const select = page.getByRole('combobox');
  await expect(select.locator('option', { hasText: bankName }).first()).toBeAttached();
  await select.selectOption({ label: bankName });
}

test.describe('Ledger', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ledger');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('renders the bank selection dropdown with a default option', async ({ page }) => {
    const select = page.getByRole('combobox');
    await expect(select).toBeVisible();
    await expect(select).toContainText('Select The Bank');
  });

  test('renders the ledger table', async ({ page }) => {
    await expect(page.locator('table')).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'S. No.' })).toBeVisible();
  });

  test('shows the add transaction button only after a bank is selected', async ({ page }) => {
    await expect(page.getByRole('button', { name: '+ Add Transaction' })).toHaveCount(0);
    await selectBank(page, 'First');
    await expect(page.getByRole('button', { name: '+ Add Transaction' })).toBeVisible();
  });

  test('loads the transactions for the selected bank', async ({ page }) => {
    await selectBank(page, 'First');
    await expect(page.locator('table tbody tr').first()).toBeVisible();
  });

  test('opens the add transaction form', async ({ page }) => {
    await selectBank(page, 'First');
    await page.getByRole('button', { name: '+ Add Transaction' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByText('+ Add New Transaction')).toBeVisible();
    await expect(dialog.getByLabel('Amount')).toBeVisible();
  });
});