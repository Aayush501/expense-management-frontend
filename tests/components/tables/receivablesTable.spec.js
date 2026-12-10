// @ts-check
import { test, expect } from '@playwright/test';

test.describe('ReceivablesTable - REMAINING', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/portfolio/receivables/remaining');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('renders Add Receivable button', async ({ page }) => {
    await expect(page.getByRole('button', { name: '+ Add Receivable' })).toBeVisible();
  });

  test('shows receivable cards or nothing-to-show message', async ({ page }) => {
    const cards = page.locator('.card');
    const empty = page.getByText('Nothing To Show Here !!!');
    await expect(cards.first().or(empty)).toBeVisible();
  });

  test('opens Add Receivable form on button click', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Receivable' }).click();
    await expect(page.getByText('+ Add New Receivable')).toBeVisible();
  });

  test('Add Receivable form can be closed with Cancel', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Receivable' }).click();
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByText('+ Add New Receivable')).not.toBeVisible();
  });
});

test.describe('ReceivablesTable - RECEIVED', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/portfolio/receivables/received');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('does not render Add Receivable button on received tab', async ({ page }) => {
    await expect(page.getByRole('button', { name: '+ Add Receivable' })).not.toBeVisible();
  });

  test('shows receivable cards or nothing-to-show message', async ({ page }) => {
    const cards = page.locator('.card');
    const empty = page.getByText('Nothing To Show Here !!!');
    await expect(cards.first().or(empty)).toBeVisible();
  });
});
