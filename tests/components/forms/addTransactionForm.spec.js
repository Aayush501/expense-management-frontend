// @ts-check
import { test, expect } from '@playwright/test';

test.describe('AddTransactionForm', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ledger');

    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();

    await page.selectOption('select[aria-label="Month Selection"]', 'First');
  });

  test('opens add transaction form when clicking Add Transaction button', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Transaction' }).click();
    await expect(page.getByText('+ Add New Transaction')).toBeVisible();
  });

  test('displays all form fields in add transaction modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Transaction' }).click();
    await expect(page.getByLabel('Choose Date')).toBeVisible();
    await expect(page.getByLabel('Amount')).toBeVisible();
    await expect(page.getByLabel('Transaction Type')).toBeVisible();
    await expect(page.getByLabel('Description')).toBeVisible();
    await expect(page.getByText('Does this transaction affect budget?')).toBeVisible();
    await expect(page.getByText('Does this transaction affect portfolio?')).toBeVisible();
  });

  test('accepts input in all form fields', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Transaction' }).click();
    await page.getByLabel('Choose Date').fill('2024-01-15');
    await page.getByLabel('Amount').fill('5000');
    await page.getByLabel('Description').fill('Test transaction');
    
    await expect(page.getByLabel('Choose Date')).toHaveValue('2024-01-15');
    await expect(page.getByLabel('Amount')).toHaveValue('5000');
    await expect(page.getByLabel('Description')).toHaveValue('Test transaction');
  });

  test('cancel button closes the modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Transaction' }).click();
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByText('+ Add New Transaction')).not.toBeVisible();
  });

  test('submit button is displayed in modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Transaction' }).click();
    await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();
  });

  test('has close button in modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Transaction' }).click();
    const closeButton = page.locator('.btn-close');
    await expect(closeButton).toBeVisible();
  });
});