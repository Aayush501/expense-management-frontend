// @ts-check
import { test, expect } from '@playwright/test';

test.describe('UserProfile', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/user/profile');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('renders the back button', async ({ page }) => {
    await expect(page.getByText('< Back')).toBeVisible();
  });

  test('renders the logged in username', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Aks' })).toBeVisible();
  });

  test('renders the profile details', async ({ page }) => {
    await expect(page.getByText('Full Name')).toBeVisible();
    await expect(page.getByText('Ashu Kumar')).toBeVisible();
    await expect(page.getByText('ashu@gmail.com')).toBeVisible();
    await expect(page.getByText('9876543210')).toBeVisible();
  });

  test('renders the profile action buttons', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Update Profile' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Change Password' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Delete Account' })).toBeVisible();
  });

  test('navigates back when the back button is clicked', async ({ page }) => {
    await page.getByText('Ledger', { exact: true }).click();
    await expect(page).toHaveURL(/\/ledger/);
    await page.getByRole('button', { name: /hello/i }).click();
    await page.getByText('See Profile').click({ force: true });
    await expect(page).toHaveURL(/\/user\/profile/);
    await page.getByText('< Back').click();
    await expect(page).toHaveURL(/\/ledger/);
  });
});