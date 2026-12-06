// @ts-check
import { test, expect } from '@playwright/test';

test.describe('EditDebtForm', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/portfolio/debts/remaining');

    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('opens edit debt form when clicking edit button', async ({ page }) => {
    await page.getByRole('button', { name: 'edit?' }).first().click();
    await expect(page.getByText('Edit Debt Details')).toBeVisible();
  });

  test('displays all form fields in edit debt modal', async ({ page }) => {
    await page.getByRole('button', { name: 'edit?' }).first().click();
    await expect(page.getByLabel('Choose Date')).toBeVisible();
    await expect(page.getByLabel('Description')).toBeVisible();
    await expect(page.getByLabel('Taken From?')).toBeVisible();
    await expect(page.getByLabel('Debt Amount')).toBeVisible();
  });

  test('accepts input in form fields', async ({ page }) => {
    await page.getByRole('button', { name: 'edit?' }).first().click();
    await page.getByLabel('Choose Date').fill('2024-06-01');
    await page.getByLabel('Description').fill('Updated debt');
    await page.getByLabel('Taken From?').fill('Updated Creditor');
    await page.getByLabel('Debt Amount').fill('9000');

    await expect(page.getByLabel('Choose Date')).toHaveValue('2024-06-01');
    await expect(page.getByLabel('Description')).toHaveValue('Updated debt');
    await expect(page.getByLabel('Taken From?')).toHaveValue('Updated Creditor');
    await expect(page.getByLabel('Debt Amount')).toHaveValue('9000');
  });

  test('cancel button closes the modal', async ({ page }) => {
    await page.getByRole('button', { name: 'edit?' }).first().click();
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByText('Edit Debt Details')).not.toBeVisible();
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
