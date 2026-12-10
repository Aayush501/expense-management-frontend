// @ts-check
import { test, expect } from '@playwright/test';

test.describe('AddReceivableForm', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/portfolio/receivables/remaining');
    
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('opens add receivable form when clicking Add Receivable button', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Receivable' }).click();
    await expect(page.getByText('+ Add New Receivable')).toBeVisible();
  });

  test('displays all form fields in add receivable modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Receivable' }).click();
    await expect(page.getByLabel('Choose Date')).toBeVisible();
    await expect(page.getByLabel('Description')).toBeVisible();
    await expect(page.getByLabel('Given To')).toBeVisible();
    await expect(page.getByLabel('Receivable Amount')).toBeVisible();
    await expect(page.getByText('Do you want to add a transaction for this action?')).toBeVisible();
  });

  test('accepts input in all form fields', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Receivable' }).click();
    await page.getByLabel('Choose Date').fill('2024-01-15');
    await page.getByLabel('Description').fill('Test receivable description');
    await page.getByLabel('Given To').fill('Test Debtor');
    await page.getByLabel('Receivable Amount').fill('5000');
    
    await expect(page.getByLabel('Choose Date')).toHaveValue('2024-01-15');
    await expect(page.getByLabel('Description')).toHaveValue('Test receivable description');
    await expect(page.getByLabel('Given To')).toHaveValue('Test Debtor');
    await expect(page.getByLabel('Receivable Amount')).toHaveValue('5000');
  });

  test('cancel button closes the modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Receivable' }).click();
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByText('+ Add New Receivable')).not.toBeVisible();
  });

  test('submit button is displayed in modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Receivable' }).click();
    await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();
  });

  test('has close button in modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Receivable' }).click();
    const closeButton = page.locator('.btn-close');
    await expect(closeButton).toBeVisible();
  });
});