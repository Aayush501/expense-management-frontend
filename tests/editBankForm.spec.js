// @ts-check
import { test, expect } from '@playwright/test';

test.describe('EditBankForm', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/user/banks');

    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('opens edit bank form when clicking edit button', async ({ page }) => {
    await page.getByRole('link', { name: 'Edit' }).first().click();
    await expect(page.getByText('Edit Bank Details')).toBeVisible();
  });

  test('displays all form fields in edit bank modal', async ({ page }) => {
    await page.getByRole('link', { name: 'Edit' }).first().click();
    await expect(page.getByLabel('Current Name Of Bank')).toBeVisible();
    await expect(page.getByLabel('Update Bank Name')).toBeVisible();
    await expect(page.getByLabel('Current Linked Email')).toBeVisible();
    await expect(page.getByLabel('Update Linked Email')).toBeVisible();
    await expect(page.getByLabel('Current Linked Phone Number')).toBeVisible();
    await expect(page.getByLabel('Update Linked Phone Number')).toBeVisible();
  });

  test('accepts input in update fields', async ({ page }) => {
    await page.getByRole('link', { name: 'Edit' }).first().click();
    await page.getByPlaceholder('Enter new name for the bank').fill('New Bank Name');
    await page.getByPlaceholder('Enter new email').fill('new@email.com');
    await page.getByPlaceholder('Enter new phone number').fill('1234567890');

    await expect(page.getByPlaceholder('Enter new name for the bank')).toHaveValue('New Bank Name');
    await expect(page.getByPlaceholder('Enter new email')).toHaveValue('new@email.com');
    await expect(page.getByPlaceholder('Enter new phone number')).toHaveValue('1234567890');
  });

  test('cancel button closes the modal', async ({ page }) => {
    await page.getByRole('link', { name: 'Edit' }).first().click();
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByText('Edit Bank Details')).not.toBeVisible();
  });

  test('submit button is displayed in modal', async ({ page }) => {
    await page.getByRole('link', { name: 'Edit' }).first().click();
    await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();
  });

  test('has close button in modal', async ({ page }) => {
    await page.getByRole('link', { name: 'Edit' }).first().click();
    await expect(page.locator('.btn-close')).toBeVisible();
  });
});
