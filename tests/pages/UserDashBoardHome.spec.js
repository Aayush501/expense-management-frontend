// @ts-check
import { test, expect } from '@playwright/test';

test.describe('UserDashBoardHome', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('redirects to the balance summary page', async ({ page }) => {
    await expect(page).toHaveURL(/\/balanceSummary/);
  });

  test('renders the balance summary heading', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Balance Summary' })).toBeVisible();
  });

  test('renders the dashboard navigation links', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'Balance Summary' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Ledger Summary' })).toBeVisible();
  });

  test('navigates to the ledger summary page', async ({ page }) => {
    await page.getByRole('link', { name: 'Ledger Summary' }).click();
    await expect(page).toHaveURL(/\/ledgerSummary/);
  });

  test('navigates to the balance summary page', async ({ page }) => {
    await page.getByRole('link', { name: 'Balance Summary' }).click();
    await expect(page).toHaveURL(/\/balanceSummary/);
  });

  test('renders the bank balance table', async ({ page }) => {
    await expect(page.getByRole('columnheader', { name: 'First' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Second' })).toBeVisible();
  });
});