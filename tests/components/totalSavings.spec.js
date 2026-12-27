// @ts-check
import { test, expect } from '@playwright/test';

test.describe('TotalSavings', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/budget');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('renders total savings label', async ({ page }) => {
    await expect(page.getByText(/Total Savings This Month/i)).toBeVisible();
  });

  test('renders a table element', async ({ page }) => {
    await expect(page.locator('table').first()).toBeVisible();
  });

  test('renders savings value or not fetched message', async ({ page }) => {
    const cell = page.locator('table td').nth(1);
    await expect(cell).toBeVisible();
  });
});
