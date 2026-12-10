// @ts-check
import { test, expect } from '@playwright/test';

test.describe('TransactionTable', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ledger');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('shows nothing-to-show message before a bank is selected', async ({ page }) => {
    await expect(page.getByText('Nothing To Show Here !!!')).toBeVisible();
  });

  test('renders bank dropdown', async ({ page }) => {
    await expect(page.getByRole('combobox')).toBeVisible();
  });

  test('renders table with column headings after selecting a bank', async ({ page }) => {
    const dropdown = page.getByRole('combobox');
    const options = await dropdown.locator('option').all();
    // skip the first placeholder option
    if (options.length > 1) {
      await dropdown.selectOption({ index: 1 });
      await expect(page.locator('table')).toBeVisible();
      const headings = ['S. No.', 'Transaction Id', 'Date', 'Description', 'Amount', 'Transaction Type', 'Balance'];
      for (const heading of headings) {
        await expect(page.getByRole('columnheader', { name: heading })).toBeVisible();
      }
    }
  });

  test('renders Add Transaction button after selecting a bank', async ({ page }) => {
    const dropdown = page.getByRole('combobox');
    const options = await dropdown.locator('option').all();
    if (options.length > 1) {
      await dropdown.selectOption({ index: 1 });
      await expect(page.getByRole('button', { name: '+ Add Transaction' })).toBeVisible();
    }
  });

  test('opens Add Transaction form on button click', async ({ page }) => {
    const dropdown = page.getByRole('combobox');
    const options = await dropdown.locator('option').all();
    if (options.length > 1) {
      await dropdown.selectOption({ index: 1 });
      await page.getByRole('button', { name: '+ Add Transaction' }).click();
      await expect(page.getByText('+ Add New Transaction')).toBeVisible();
    }
  });

  test('Add Transaction form can be closed with Cancel', async ({ page }) => {
    const dropdown = page.getByRole('combobox');
    const options = await dropdown.locator('option').all();
    if (options.length > 1) {
      await dropdown.selectOption({ index: 1 });
      await page.getByRole('button', { name: '+ Add Transaction' }).click();
      await page.getByRole('button', { name: 'Cancel' }).click();
      await expect(page.getByText('+ Add New Transaction')).not.toBeVisible();
    }
  });
});
