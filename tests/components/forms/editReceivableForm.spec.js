// @ts-check
import { test, expect } from '@playwright/test';

test.describe('EditReceivableForm', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/portfolio/receivables/remaining');

    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('opens edit receivable form when clicking edit button', async ({ page }) => {
    await page.getByRole('button', { name: 'edit?' }).first().click();
    await expect(page.getByText('Edit Receivable Details')).toBeVisible();
  });

  test('displays all form fields in edit receivable modal', async ({ page }) => {
    await page.getByRole('button', { name: 'edit?' }).first().click();
    await expect(page.getByLabel('Choose Date')).toBeVisible();
    await expect(page.getByLabel('Description')).toBeVisible();
    await expect(page.getByLabel('Given To?')).toBeVisible();
    await expect(page.getByLabel('Receivable Amount')).toBeVisible();
  });

  test('accepts input in form fields', async ({ page }) => {
    await page.getByRole('button', { name: 'edit?' }).first().click();
    await page.getByLabel('Choose Date').fill('2024-06-01');
    await page.getByLabel('Description').fill('Updated receivable');
    await page.getByLabel('Given To?').fill('Updated Debtor');
    await page.getByLabel('Receivable Amount').fill('7000');

    await expect(page.getByLabel('Choose Date')).toHaveValue('2024-06-01');
    await expect(page.getByLabel('Description')).toHaveValue('Updated receivable');
    await expect(page.getByLabel('Given To?')).toHaveValue('Updated Debtor');
    await expect(page.getByLabel('Receivable Amount')).toHaveValue('7000');
  });

  test('cancel button closes the modal', async ({ page }) => {
    await page.getByRole('button', { name: 'edit?' }).first().click();
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByText('Edit Receivable Details')).not.toBeVisible();
  });

  test('submit button is displayed in modal', async ({ page }) => {
    await page.getByRole('button', { name: 'edit?' }).first().click();
    await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();
  });

  test('has close button in modal', async ({ page }) => {
    await page.getByRole('button', { name: 'edit?' }).first().click();
    await expect(page.locator('.btn-close')).toBeVisible();
  });
});
