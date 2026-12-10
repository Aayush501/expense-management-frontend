// @ts-check
import { test, expect } from '@playwright/test';

test.describe('BalanceSummaryTable', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/balanceSummary');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('renders Balance Summary heading', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Balance Summary' })).toBeVisible();
  });

  test('renders a table or loading message', async ({ page }) => {
    const table = page.locator('table');
    const loading = page.getByText('please wait till the data is loading');
    await expect(table.or(loading)).toBeVisible();
  });

  test('table has Total column header when banks are loaded', async ({ page }) => {
    const table = page.locator('table');
    await expect(table).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Total' })).toBeVisible();
  });

  test('table has Current Balance row label', async ({ page }) => {
    await expect(page.locator('table')).toBeVisible();
    await expect(page.getByRole('cell', { name: 'Current Balance' })).toBeVisible();
  });

  test('table header row contains # column', async ({ page }) => {
    await expect(page.locator('table')).toBeVisible();
    await expect(page.getByRole('columnheader', { name: '#' })).toBeVisible();
  });
});
