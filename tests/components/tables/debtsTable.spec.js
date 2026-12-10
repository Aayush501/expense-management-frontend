// @ts-check
import { test, expect } from '@playwright/test';

test.describe('DebtsTable - REMAINING', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/portfolio/debts/remaining');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('renders Add Debt button', async ({ page }) => {
    await expect(page.getByRole('button', { name: '+ Add Debt' })).toBeVisible();
  });

  test('shows debt cards or nothing-to-show message', async ({ page }) => {
    const cards = page.locator('.card');
    const empty = page.getByText('Nothing To Show Here !!!');
    await expect(cards.first().or(empty)).toBeVisible();
  });

  test('opens Add Debt form on button click', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Debt' }).click();
    await expect(page.getByText('+ Add A New Debt')).toBeVisible();
  });

  test('Add Debt form can be closed with Cancel', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Debt' }).click();
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByText('+ Add A New Debt')).not.toBeVisible();
  });
});

test.describe('DebtsTable - PAID', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/portfolio/debts/paid');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('does not render Add Debt button on paid tab', async ({ page }) => {
    await expect(page.getByRole('button', { name: '+ Add Debt' })).not.toBeVisible();
  });

  test('shows debt cards or nothing-to-show message', async ({ page }) => {
    const cards = page.locator('.card');
    const empty = page.getByText('Nothing To Show Here !!!');
    await expect(cards.first().or(empty)).toBeVisible();
  });
});
