// @ts-check
import { test, expect } from '@playwright/test';

test.describe('BudgetTable', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/budget');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('renders Credit section heading', async ({ page }) => {
    await expect(page.getByText('Credit')).toBeVisible();
  });

  test('renders Debit section heading', async ({ page }) => {
    await expect(page.getByText('Debit')).toBeVisible();
  });

  test('credit table has Income and Amount column headings', async ({ page }) => {
    await expect(page.getByRole('cell', { name: 'Income' })).toBeVisible();
    await expect(page.getByRole('cell', { name: 'Amount' }).first()).toBeVisible();
  });

  test('debit table has Expected-Expense, Expected-Amount, Actual-Amount headings', async ({ page }) => {
    await expect(page.getByRole('cell', { name: 'Expected-Expense' })).toBeVisible();
    await expect(page.getByRole('cell', { name: 'Expected-Amount' })).toBeVisible();
    await expect(page.getByRole('cell', { name: 'Actual-Amount' })).toBeVisible();
  });

  test('credit table has Previous Savings row', async ({ page }) => {
    await expect(page.getByRole('cell', { name: 'Previous Savings' })).toBeVisible();
  });

  test('credit table has Total row', async ({ page }) => {
    await expect(page.getByRole('cell', { name: 'Total' }).first()).toBeVisible();
  });

  test('renders Add Income button', async ({ page }) => {
    await expect(page.getByRole('button', { name: '+ Add Income' })).toBeVisible();
  });

  test('renders Add Expected-Expense button', async ({ page }) => {
    await expect(page.getByRole('button', { name: '+ Add Expected-Expense' })).toBeVisible();
  });

  test('renders month/year date picker', async ({ page }) => {
    await expect(page.locator('input[type="month"]')).toBeVisible();
  });
});
