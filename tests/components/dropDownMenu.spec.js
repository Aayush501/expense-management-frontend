// @ts-check
import { test, expect } from '@playwright/test';

test.describe('DropDownMenu', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ledger');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('renders the bank selection dropdown', async ({ page }) => {
    await expect(page.getByRole('combobox')).toBeVisible();
  });

  test('renders default Select The Bank option', async ({ page }) => {
    await expect(page.getByRole('combobox')).toContainText('Select The Bank');
  });

  test('dropdown contains bank options after load', async ({ page }) => {
    const options = page.locator('select option');
    await expect.poll(async () => await options.count()).toBeGreaterThan(1);
  });

  test('selecting a bank updates the dropdown value', async ({ page }) => {
    const select = page.getByRole('combobox');
    const options = await select.locator('option').allTextContents();
    const bankOption = options.find(o => o !== 'Select The Bank');
    if (bankOption) {
      await select.selectOption({ label: bankOption });
      await expect(select).toHaveValue(bankOption);
    }
  });
});
