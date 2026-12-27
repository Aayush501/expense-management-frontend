// @ts-check
import { test, expect } from '@playwright/test';

test.describe('NavbarAccountOptions', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('renders hello button with username', async ({ page }) => {
    await expect(page.getByRole('button', { name: /hello/i })).toBeVisible();
  });

  test('opens popover on button click', async ({ page }) => {
    await page.getByRole('button', { name: /hello/i }).click();
    await expect(page.getByText('Logout')).toBeVisible();
  });

  test('shows See Profile option in popover', async ({ page }) => {
    await page.getByRole('button', { name: /hello/i }).click();
    await expect(page.getByRole('button', { name: 'See Profile' })).toBeVisible();
  });

  test('shows Bank Management option in popover', async ({ page }) => {
    await page.getByRole('button', { name: /hello/i }).click();
    await expect(page.getByRole('button', { name: 'Bank Management' })).toBeVisible();
  });

  test('navigates to profile page on See Profile click', async ({ page }) => {
    await page.getByRole('button', { name: /hello/i }).click();
    await page.getByRole('button', { name: 'See Profile' }).click();
    await expect(page).toHaveURL(/\/user\/profile/);
  });

  test('navigates to banks page on Bank Management click', async ({ page }) => {
    await page.getByRole('button', { name: /hello/i }).click();
    await page.getByRole('button', { name: 'Bank Management' }).click();
    await expect(page).toHaveURL(/\/user\/banks/);
  });

  test('hides See Profile when on profile page', async ({ page }) => {
    await page.goto('/user/profile');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
    await page.getByRole('button', { name: /hello/i }).click();
    await expect(page.getByRole('button', { name: 'See Profile' })).not.toBeVisible();
  });
});
