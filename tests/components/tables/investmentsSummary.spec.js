// @ts-check
import { test, expect } from '@playwright/test';

test.describe('InvestmentsSummary', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/portfolio/investments/summary');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('renders Add Investment button', async ({ page }) => {
    await expect(page.getByRole('button', { name: '+ Add Investment' })).toBeVisible();
  });

  test('renders a table', async ({ page }) => {
    await expect(page.locator('table')).toBeVisible();
  });

  test('table has all column headings', async ({ page }) => {
    const headings = ['S.No.', 'Investment Id', 'Investments', 'Type', 'Installment', 'Cumulative', 'Aggregated Payments', 'Current Amount'];
    for (const heading of headings) {
      await expect(page.getByRole('columnheader', { name: heading })).toBeVisible();
    }
  });

  test('opens Add Investment form on button click', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Investment' }).click();
    await expect(page.getByText('+ Add New Investment')).toBeVisible();
  });

  test('Add Investment form can be closed with Cancel', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Investment' }).click();
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByText('+ Add New Investment')).not.toBeVisible();
  });
});
