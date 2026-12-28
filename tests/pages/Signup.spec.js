// @ts-check
import { test, expect } from '@playwright/test';

test.describe('Signup', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(page.getByRole('button', { name: /hello/i })).toBeVisible();
    await page.getByRole('button', { name: 'Signup' }).click();
    await expect(page).toHaveURL(/\/signup/);
  });

  test('renders all signup fields', async ({ page }) => {
    await expect(page.getByLabel('First Name')).toBeVisible();
    await expect(page.getByLabel('Last Name')).toBeVisible();
    await expect(page.getByLabel('Username')).toBeVisible();
    await expect(page.getByLabel('Password')).toBeVisible();
    await expect(page.getByLabel('Email')).toBeVisible();
    await expect(page.getByLabel('Phone')).toBeVisible();
  });

  test('accepts input in all signup fields', async ({ page }) => {
    await page.getByLabel('First Name').fill('John');
    await page.getByLabel('Last Name').fill('Doe');
    await page.getByLabel('Username').fill('johndoe');
    await page.getByLabel('Password').fill('password123');
    await page.getByLabel('Email').fill('john@example.com');
    await page.getByLabel('Phone').fill('1234567890');

    await expect(page.getByLabel('First Name')).toHaveValue('John');
    await expect(page.getByLabel('Last Name')).toHaveValue('Doe');
    await expect(page.getByLabel('Username')).toHaveValue('johndoe');
    await expect(page.getByLabel('Password')).toHaveValue('password123');
    await expect(page.getByLabel('Email')).toHaveValue('john@example.com');
    await expect(page.getByLabel('Phone')).toHaveValue('1234567890');
  });

  test('renders the submit and login buttons', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  });

  test('navigates to the home page when the login button is clicked', async ({ page }) => {
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/\/(balanceSummary)?\/?$/);
    await expect(page.getByRole('heading', { name: 'Balance Summary' })).toBeVisible();
  });
});