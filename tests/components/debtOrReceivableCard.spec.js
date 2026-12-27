// @ts-check
import { test, expect } from '@playwright/test';

test.describe('DebtOrReceivableCard', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/portfolio/debts/remaining');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('renders card with from label', async ({ page }) => {
    await expect(page.getByText(/From:/i).first()).toBeVisible();
  });

  test('renders card with amount label', async ({ page }) => {
    await expect(page.getByText(/Amount:/i).first()).toBeVisible();
  });

  test('renders card with date label', async ({ page }) => {
    await expect(page.getByText(/Date:/i).first()).toBeVisible();
  });

  test('renders mark as settled button', async ({ page }) => {
    await expect(page.getByRole('button', { name: '✓ Mark As Setteled' }).first()).toBeVisible();
  });

  test('renders edit button', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'edit?' }).first()).toBeVisible();
  });

  test('opens mark as settled modal on button click', async ({ page }) => {
    await page.getByRole('button', { name: '✓ Mark As Setteled' }).first().click();
    await expect(page.locator('.modal')).toBeVisible();
  });

  test('opens edit form on edit button click', async ({ page }) => {
    await page.getByRole('button', { name: 'edit?' }).first().click();
    await expect(page.locator('.modal')).toBeVisible();
  });
});
