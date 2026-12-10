// @ts-check
import { test, expect } from '@playwright/test';

test.describe('EditInvestmentForm', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/portfolio/investments/summary');

    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('opens edit investment form when clicking edit button', async ({ page }) => {
    await page.getByRole('button', { name: 'edit?' }).first().click();
    await expect(page.getByText('Edit Investment Details')).toBeVisible();
  });

  test('displays all form fields in edit investment modal', async ({ page }) => {
    await page.getByRole('button', { name: 'edit?' }).first().click();
    await expect(page.getByLabel('Name Of Investment')).toBeVisible();
    await expect(page.getByLabel('Investment Type')).toBeVisible();
    await expect(page.getByLabel('Current Value')).toBeVisible();
  });

  test('accepts input in form fields', async ({ page }) => {
    await page.getByRole('button', { name: 'edit?' }).first().click();
    await page.getByLabel('Name Of Investment').fill('Updated Investment');
    await page.getByLabel('Current Value').fill('20000');

    await expect(page.getByLabel('Name Of Investment')).toHaveValue('Updated Investment');
    await expect(page.getByLabel('Current Value')).toHaveValue('20000');
  });

  test('cancel button closes the modal', async ({ page }) => {
    await page.getByRole('button', { name: 'edit?' }).first().click();
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByText('Edit Investment Details')).not.toBeVisible();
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
