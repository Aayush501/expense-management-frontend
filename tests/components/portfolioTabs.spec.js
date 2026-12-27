// @ts-check
import { test, expect } from '@playwright/test';

test.describe('PortfolioTabs', () => {

  test('renders investments tab links', async ({ page }) => {
    await page.goto('/portfolio/investments/summary');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(page.getByRole('link', { name: 'Summary' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Ledger' })).toBeVisible();
  });

  test('renders debts tab links', async ({ page }) => {
    await page.goto('/portfolio/debts/remaining');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(page.getByRole('link', { name: 'Remaining' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Paid' })).toBeVisible();
  });

  test('renders receivables tab links', async ({ page }) => {
    await page.goto('/portfolio/receivables/remaining');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(page.getByRole('link', { name: 'Remaining' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Received' })).toBeVisible();
  });
});
