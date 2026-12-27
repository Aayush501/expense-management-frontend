// @ts-check
import { test, expect } from '@playwright/test';

test.describe('SimpleCardWithoutImage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/user/banks');
    await page.getByLabel('Username or Email').fill('Aks');
    await page.getByLabel('Password').fill('aks');
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test('renders at least one card', async ({ page }) => {
    await expect(page.locator('.card').first()).toBeVisible();
  });

  test('renders card title', async ({ page }) => {
    await expect(page.locator('.card-title').first()).toBeVisible();
  });

  test('renders card subtitle', async ({ page }) => {
    await expect(page.locator('.card-subtitle').first()).toBeVisible();
  });

  test('renders card text content', async ({ page }) => {
    await expect(page.locator('.card-text').first()).toBeVisible();
  });

  test('renders card link', async ({ page }) => {
    await expect(page.locator('.card-link').first()).toBeVisible();
  });
});
