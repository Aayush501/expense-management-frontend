// @ts-check
import { test, expect } from '@playwright/test';

test.describe('AddIncomeForm', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/budget');
    
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('opens add income form when clicking Add Income button', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Income' }).click();
    const modal = page.getByRole('dialog');
    await expect(modal.getByText('+ Add Income')).toBeVisible();
  });

  test('displays all form fields in add income modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Income' }).click();
    await expect(page.getByLabel('Income Source')).toBeVisible();
    await expect(page.getByLabel('Amount')).toBeVisible();
    await expect(page.getByText('Do you want to add a transaction for this action?')).toBeVisible();
  });

  test('accepts input in all form fields', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Income' }).click();
    await page.getByLabel('Income Source').fill('Test Income');
    await page.getByLabel('Amount').fill('10000');
    
    await expect(page.getByLabel('Income Source')).toHaveValue('Test Income');
    await expect(page.getByLabel('Amount')).toHaveValue('10000');
  });

  test('cancel button closes the modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Income' }).click();
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  test('submit button is displayed in modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Income' }).click();
    await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();
  });

  test('has close button in modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Income' }).click();
    const closeButton = page.locator('.btn-close');
    await expect(closeButton).toBeVisible();
  });
});