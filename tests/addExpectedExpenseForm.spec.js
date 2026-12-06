// @ts-check
import { test, expect } from '@playwright/test';

test.describe('AddExpectedExpenseForm', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/budget');
    
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('opens add expected expense form when clicking Add Expected-Expense button', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Expected-Expense' }).click();
    await expect(page.getByText('+ Add Expected Expense')).toBeVisible();
  });

  test('displays all form fields in add expected expense modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Expected-Expense' }).click();
    await expect(page.getByLabel('Expected Expense:')).toBeVisible();
    await expect(page.getByLabel('Expected Amount')).toBeVisible();
    await expect(page.getByText('Do you want to add a transaction for this action?')).toBeVisible();
  });

  test('accepts input in all form fields', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Expected-Expense' }).click();
    await page.getByLabel('Expected Expense:').fill('Test Expense');
    await page.getByLabel('Expected Amount').fill('5000');
    
    await expect(page.getByLabel('Expected Expense:')).toHaveValue('Test Expense');
    await expect(page.getByLabel('Expected Amount')).toHaveValue('5000');
  });

  test('cancel button closes the modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Expected-Expense' }).click();
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByText('+ Add Expected Expense')).not.toBeVisible();
  });

  test('submit button is displayed in modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Expected-Expense' }).click();
    await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();
  });

  test('has close button in modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Expected-Expense' }).click();
    const closeButton = page.locator('.btn-close');
    await expect(closeButton).toBeVisible();
  });
});