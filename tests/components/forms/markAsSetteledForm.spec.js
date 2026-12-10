// @ts-check
import { test, expect } from '@playwright/test';

test.describe('MarkAsSetteledForm', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/portfolio/debts/remaining');

    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('opens mark as settled form when clicking the button', async ({ page }) => {
    await page.getByRole('button', { name: '✓ Mark As Setteled' }).first().click();
    await expect(page.getByText('You are marking as setteled this: ')).toBeVisible();
  });

  test('displays add transaction dropdown', async ({ page }) => {
    await page.getByRole('button', { name: '✓ Mark As Setteled' }).first().click();
    await expect(page.getByText('Do you want to add a transaction for this action?')).toBeVisible();
  });

  test('does not show extra fields when No is selected by default', async ({ page }) => {
    await page.getByRole('button', { name: '✓ Mark As Setteled' }).first().click();
    await expect(page.getByLabel('Select Bank')).not.toBeVisible();
  });

  test('shows extra fields when Yes is selected', async ({ page }) => {
    await page.getByRole('button', { name: '✓ Mark As Setteled' }).first().click();
    await page.getByRole('combobox').selectOption('yes');
    await expect(page.getByLabel('Select Bank')).toBeVisible();
    await expect(page.getByLabel('Date')).toBeVisible();
    await expect(page.getByLabel('Amount')).toBeVisible();
    await expect(page.getByLabel('Description')).toBeVisible();
  });

  test('cancel button closes the modal', async ({ page }) => {
    await page.getByRole('button', { name: '✓ Mark As Setteled' }).first().click();
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByText('You are marking this')).not.toBeVisible();
  });

  test('submit button is displayed in modal', async ({ page }) => {
    await page.getByRole('button', { name: '✓ Mark As Setteled' }).first().click();
    await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();
  });

  test('has close button in modal', async ({ page }) => {
    await page.getByRole('button', { name: '✓ Mark As Setteled' }).first().click();
    await expect(page.locator('.btn-close')).toBeVisible();
  });
});
