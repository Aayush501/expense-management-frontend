// @ts-check
import { test, expect } from '@playwright/test';

test.describe('BankManagement', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/user/banks');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('renders the back button and the add new bank button', async ({ page }) => {
    await expect(page.getByText('< Back')).toBeVisible();
    await expect(page.getByRole('button', { name: '+ Add New Bank' })).toBeVisible();
  });

  test('shows bank cards or a no banks message', async ({ page }) => {
    const firstCard = page.locator('.card').first();
    const noBanks = page.getByText('No Banks Available');
    await expect(firstCard.or(noBanks)).toBeVisible();
  });

  test('opens the add bank modal when add new bank is clicked', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add New Bank' }).click();
    await expect(page.getByText('+ Add A New Bank')).toBeVisible();
    await expect(page.getByLabel('Name Of Bank')).toBeVisible();
  });

  test('opens the edit bank modal from a bank card', async ({ page }) => {
    await page.locator('.card').first().getByRole('link', { name: 'Edit' }).click();
    await expect(page.locator('.modal-title').filter({ hasText: 'Edit Bank Details' })).toBeVisible();
    await expect(page.getByLabel('Update Bank Name')).toBeVisible();
  });

  test('navigates back when the back button is clicked', async ({ page }) => {
    await page.getByText('Ledger', { exact: true }).click();
    await expect(page).toHaveURL(/\/ledger/);
    await page.getByRole('button', { name: /hello/i }).click();
    await page.getByRole('button', { name: 'Bank Management' }).click();
    await expect(page).toHaveURL(/\/user\/banks/);
    await page.getByText('< Back').click();
    await expect(page).toHaveURL(/\/ledger/);
  });
});