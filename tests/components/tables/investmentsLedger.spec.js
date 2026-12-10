// @ts-check
import { test, expect } from '@playwright/test';

test.describe('InvestmentsLedger', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/portfolio/investments/ledger');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('renders a table', async ({ page }) => {
    await expect(page.locator('table')).toBeVisible();
  });

  test('table has all column headings', async ({ page }) => {
    const headings = ['S.No.', 'ID', 'Transaction Type', 'Investment ID', 'Investment Name', 'Amount'];
    for (const heading of headings) {
      await expect(page.getByRole('columnheader', { name: heading, exact: true })).toBeVisible();
    }
  });
});
