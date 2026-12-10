// @ts-check
import { test, expect } from '@playwright/test';

test.describe('AddInvestmentForm', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/portfolio/investments/summary');
    
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('opens add investment form when clicking Add Investment button', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Investment' }).click();
    await expect(page.getByText('+ Add New Investment')).toBeVisible();
  });

  test('displays all form fields in add investment modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Investment' }).click();
    await expect(page.getByLabel('Name Of Investment')).toBeVisible();
    await expect(page.getByLabel('Investment Type')).toBeVisible();
    await expect(page.getByLabel('Installment Amount')).toBeVisible();
    await expect(page.getByLabel('Cumulative')).toBeVisible();
    await expect(page.getByLabel('Current Value')).toBeVisible();
  });

  test('accepts input in all form fields', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Investment' }).click();
    await page.getByLabel('Name Of Investment').fill('Test Investment');
    await page.getByLabel('Installment Amount').fill('1000');
    await page.getByLabel('Cumulative').fill('12');
    await page.getByLabel('Current Value').fill('12000');
    
    await expect(page.getByLabel('Name Of Investment')).toHaveValue('Test Investment');
    await expect(page.getByLabel('Installment Amount')).toHaveValue('1000');
    await expect(page.getByLabel('Cumulative')).toHaveValue('12');
    await expect(page.getByLabel('Current Value')).toHaveValue('12000');
  });

  test('cancel button closes the modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Investment' }).click();
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByText('+ Add New Investment')).not.toBeVisible();
  });

  test('submit button is displayed in modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Investment' }).click();
    await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();
  });

  test('has close button in modal', async ({ page }) => {
    await page.getByRole('button', { name: '+ Add Investment' }).click();
    const closeButton = page.locator('.btn-close');
    await expect(closeButton).toBeVisible();
  });
});