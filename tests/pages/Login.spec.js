// @ts-check
import { test, expect } from '@playwright/test';

test.describe('Login', () => {
  test('renders the username and password fields', async ({ page }) => {
    await page.goto('/login');
    await expect(page.getByLabel('Username or Email')).toBeVisible();
    await expect(page.getByLabel('Password')).toBeVisible();
    await expect(page.getByLabel('Username or Email')).toHaveAttribute('placeholder', 'Enter Username Or Email');
    await expect(page.getByLabel('Password')).toHaveAttribute('placeholder', 'Password');
  });

  test('accepts input in the username and password fields', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Username or Email').fill('Aks');
    await expect(page.getByLabel('Username or Email')).toHaveValue('Aks');
    await page.getByLabel('Password').fill('aks');
    await expect(page.getByLabel('Password')).toHaveValue('aks');
  });

  test('shows an alert when submitting empty credentials', async ({ page }) => {
    await page.goto('/login');
    const dialogPromise = page.waitForEvent('dialog');
    const clickPromise = page.getByRole('button', { name: 'Submit' }).click();
    const dialog = await dialogPromise;
    expect(dialog.message()).toBe('Please Enter Correct Credentials');
    await dialog.dismiss();
    await clickPromise;
  });

  test('logs in with valid credentials', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(page.getByRole('button', { name: /hello/i })).toBeVisible();
  });

  test('navigates to the signup page when the signup button is clicked', async ({ page }) => {
    await page.goto('/login');
    await page.getByRole('button', { name: 'Signup' }).click();
    await expect(page).toHaveURL(/\/signup/);
  });
});