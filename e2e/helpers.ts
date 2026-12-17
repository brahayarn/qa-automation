import { expect, type Page } from '@playwright/test';
import { USERS } from './data';

export async function loginAs(
  page: Page,
  user: { username: string; password: string } = USERS.standard,
) {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(user.username);
  await page.getByPlaceholder('Password').fill(user.password);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory\.html/);
}
