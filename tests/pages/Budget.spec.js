// @ts-check
import { test, expect } from '@playwright/test';

test.describe('Budget', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/budget');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('renders the credit and debit sections', async ({ page }) => {
    await expect(page.locator('.list-group-item').filter({ hasText: 'Credit' })).toBeVisible();
    await expect(page.locator('.list-group-item').filter({ hasText: 'Debit' })).toBeVisible();
  });

  test('renders the month and year picker', async ({ page }) => {
    await expect(page.getByText('Select Month and Year')).toBeVisible();
    await expect(page.locator("input[type='month']")).toBeVisible();
  });

  test('renders the total savings section', async ({ page }) => {
    await expect(page.getByText('Total Savings This Month')).toBeVisible();
  });

  test('renders the add income and add expected expense buttons', async ({ page }) => {
    await expect(page.getByRole('button', { name: '+ Add Income' })).toBeVisible();
    await expect(page.getByRole('button', { name: '+ Add Expected-Expense' })).toBeVisible();
  });

  test('opens the add income modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Income' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByText('+ Add Income')).toBeVisible();
    await expect(dialog.getByLabel('Income Source')).toBeVisible();
    await expect(dialog.getByLabel('Amount')).toBeVisible();
  });

  test('opens the add expected expense modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Expected-Expense' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByText('+ Add Expected Expense')).toBeVisible();
    await expect(dialog.getByLabel('Expected Expense:')).toBeVisible();
    await expect(dialog.getByLabel('Expected Amount')).toBeVisible();
  });

  test('updates the budget when the month changes', async ({ page }) => {
    const monthInput = page.locator("input[type='month']");
    await monthInput.fill('2026-01');
    await expect(monthInput).toHaveValue('2026-01');
    await expect(page.getByText('salary')).toBeVisible();
  });
});