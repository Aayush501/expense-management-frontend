// @ts-check
import { test, expect } from '@playwright/test';

test.describe('Portfolio', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/portfolio');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('redirects to the investments summary', async ({ page }) => {
    await expect(page).toHaveURL(/\/portfolio\/investments\/summary/);
  });

  test('renders the portfolio navigation links', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'Investments' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Debts' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Receivables' })).toBeVisible();
  });

  test('navigates to debts when Debts is clicked', async ({ page }) => {
    await page.getByRole('link', { name: 'Debts' }).click();
    await expect(page).toHaveURL(/\/portfolio\/debts/);
  });

  test('navigates to receivables when Receivables is clicked', async ({ page }) => {
    await page.getByRole('link', { name: 'Receivables' }).click();
    await expect(page).toHaveURL(/\/portfolio\/receivables/);
  });

  test('renders the investments sub-navigation', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'Summary' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Ledger' })).toBeVisible();
  });
});