// @ts-check
import { test, expect } from '@playwright/test';

test.describe('AddBankForm', () => {
  test.beforeEach(async ({ page }) => {

    // Navigate to login page first
    await page.goto('/user/banks');
    
    // Fill in login credentials
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    
    // Click submit 
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('opens add bank form when clicking Add New Bank button', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add New Bank' }).click();
    await expect(page.getByText('+ Add A New Bank')).toBeVisible();
  });

  test('displays all form fields in add bank modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add New Bank' }).click();
    await expect(page.getByLabel('Name Of Bank')).toBeVisible();
    await expect(page.getByLabel('Enter Linked Email')).toBeVisible();
    await expect(page.getByLabel('Linked Phone Number')).toBeVisible();
    await expect(page.getByLabel('Initial Balance')).toBeVisible();
  });

  test('accepts input in all form fields', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add New Bank' }).click();
    await page.getByLabel('Name Of Bank').fill('Test Bank');
    await page.getByLabel('Enter Linked Email').fill('test@bank.com');
    await page.getByLabel('Linked Phone Number').fill('1234567890');
    await page.getByLabel('Initial Balance').fill('10000');
    
    await expect(page.getByLabel('Name Of Bank')).toHaveValue('Test Bank');
    await expect(page.getByLabel('Enter Linked Email')).toHaveValue('test@bank.com');
    await expect(page.getByLabel('Linked Phone Number')).toHaveValue('1234567890');
    await expect(page.getByLabel('Initial Balance')).toHaveValue('10000');
  });

  test('cancel button closes the modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add New Bank' }).click();
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByText('+ Add A New Bank')).not.toBeVisible();
  });

  test('submit button is displayed in modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add New Bank' }).click();
    await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();
  });

  test('has close button in modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add New Bank' }).click();
    const closeButton = page.locator('.btn-close');
    await expect(closeButton).toBeVisible();
  });
});