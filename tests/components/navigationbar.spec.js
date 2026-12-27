// @ts-check
import { test, expect } from '@playwright/test';

test.describe('NavigationBar', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('renders Home nav item', async ({ page }) => {
    await expect(page.getByText('Home')).toBeVisible();
  });

  test('renders Ledger nav item', async ({ page }) => {
    await expect(page.getByText('Ledger', {exact : true})).toBeVisible();
  });

  test('renders Portfolio nav item', async ({ page }) => {
    await expect(page.getByText('Portfolio')).toBeVisible();
  });

  test('renders Budget nav item', async ({ page }) => {
    await expect(page.getByText('Budget')).toBeVisible();
  });

  test('navigates to ledger on Ledger click', async ({ page }) => {
    await page.getByText('Ledger', {exact : true}).click();
    await expect(page).toHaveURL(/\/ledger/);
  });

  test('navigates to portfolio on Portfolio click', async ({ page }) => {
    await page.getByText('Portfolio').click();
    await expect(page).toHaveURL(/\/portfolio/);
  });

  test('navigates to budget on Budget click', async ({ page }) => {
    await page.getByText('Budget').click();
    await expect(page).toHaveURL(/\/budget/);
  });
});
