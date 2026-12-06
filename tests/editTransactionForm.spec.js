// @ts-check
import { test, expect } from '@playwright/test';

test.describe('EditTransactionForm', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ledger');

    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
    await page.selectOption('select[aria-label="Month Selection"]', 'First');
  });

  test('opens edit transaction form when clicking edit button', async ({ page }) => {
    await page.getByRole('button', { name: 'edit?' }).first().click();
    await expect(page.getByText('Edit Transaction Details')).toBeVisible();
  });

  test('displays all form fields in edit transaction modal', async ({ page }) => {
    await page.getByRole('button', { name: 'edit?' }).first().click();
    await expect(page.getByLabel('Choose Date')).toBeVisible();
    await expect(page.getByLabel('Amount')).toBeVisible();
    await expect(page.getByLabel('Transaction Type')).toBeVisible();
    await expect(page.getByLabel('Description')).toBeVisible();
    await expect(page.getByText('Does this transaction affect budget?')).toBeVisible();
    await expect(page.getByText('Does this transaction affect portfolio?')).toBeVisible();
  });

  test('accepts input in form fields', async ({ page }) => {
    await page.getByRole('button', { name: 'edit?' }).first().click();
    await page.getByLabel('Choose Date').fill('2024-06-01');
    await page.getByLabel('Amount').fill('8000');
    await page.getByLabel('Description').fill('Updated transaction');

    await expect(page.getByLabel('Choose Date')).toHaveValue('2024-06-01');
    await expect(page.getByLabel('Amount')).toHaveValue('8000');
    await expect(page.getByLabel('Description')).toHaveValue('Updated transaction');
  });

  test('cancel button closes the modal', async ({ page }) => {
    await page.getByRole('button', { name: 'edit?' }).first().click();
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByText('Edit Transaction Details')).not.toBeVisible();
  });

  test('submit button is displayed in modal', async ({ page }) => {
    await page.getByRole('button', { name: 'edit?' }).first().click();
    await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();
  });

  test('has close button in modal', async ({ page }) => {
    await page.getByRole('button', { name: 'edit?' }).first().click();
    await expect(page.locator('.btn-close')).toBeVisible();
  });
});
