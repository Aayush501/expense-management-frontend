// @ts-check
import { test, expect } from '@playwright/test';

test.describe('AddDebtForm', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/portfolio/debts/remaining');
    
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('opens add debt form when clicking Add Debt button', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Debt' }).click();
    await expect(page.getByText('+ Add A New Debt')).toBeVisible();
  });

  test('displays all form fields in add debt modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Debt' }).click();
    await expect(page.getByLabel('Choose Date')).toBeVisible();
    await expect(page.getByLabel('Description')).toBeVisible();
    await expect(page.getByLabel('Taken From?')).toBeVisible();
    await expect(page.getByLabel('Debt Amount')).toBeVisible();
    await expect(page.getByText('Do you want to add a transaction for this action?')).toBeVisible();
  });

  test('accepts input in all form fields', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Debt' }).click();
    await page.getByLabel('Choose Date').fill('2024-01-15');
    await page.getByLabel('Description').fill('Test debt description');
    await page.getByLabel('Taken From?').fill('Test Creditor');
    await page.getByLabel('Debt Amount').fill('5000');
    
    await expect(page.getByLabel('Choose Date')).toHaveValue('2024-01-15');
    await expect(page.getByLabel('Description')).toHaveValue('Test debt description');
    await expect(page.getByLabel('Taken From?')).toHaveValue('Test Creditor');
    await expect(page.getByLabel('Debt Amount')).toHaveValue('5000');
  });

  test('cancel button closes the modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Debt' }).click();
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByText('+ Add A New Debt')).not.toBeVisible();
  });

  test('submit button is displayed in modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Debt' }).click();
    await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();
  });

  test('has close button in modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Debt' }).click();
    const closeButton = page.locator('.btn-close');
    await expect(closeButton).toBeVisible();
  });
});