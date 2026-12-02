import { test as setup, expect } from '@playwright/test';
import { LoginPage } from './pages/login.page';
import { AUTH_FILE, USERS } from './data/users';

setup('вхід стандартного користувача', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  const inventory = await login.loginAs(
    USERS.standard.username,
    USERS.standard.password,
  );
  await expect(inventory.title).toHaveText('Products');
  await page.context().storageState({ path: AUTH_FILE });
});
