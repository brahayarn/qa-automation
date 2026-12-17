import { test, expect } from './fixtures';
import { USERS } from './data/users';

test.describe('Вхід до системи', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test(
    'користувач із коректними даними потрапляє до каталогу',
    { tag: '@smoke' },
    async ({ page, loginPage }) => {
      const inventory = await loginPage.loginAs(
        USERS.standard.username,
        USERS.standard.password,
      );

      await expect(page).toHaveURL(/inventory\.html/);
      await expect(inventory.title).toHaveText('Products');
    },
  );

  test('заблокований користувач отримує повідомлення про помилку', async ({
    page,
    loginPage,
  }) => {
    await loginPage.loginAs(USERS.locked.username, USERS.locked.password);

    await expect(loginPage.error).toBeVisible();
    await expect(loginPage.error).toContainText(/locked out/i);
    await expect(page).not.toHaveURL(/inventory/);
  });

  test('порожні поля не пропускають до системи', async ({
    page,
    loginPage,
  }) => {
    await loginPage.loginAs('', '');

    await expect(loginPage.error).toContainText(/Username is required/i);
    await expect(page).not.toHaveURL(/inventory/);
  });

  test('без входу каталог недоступний', async ({ page, loginPage }) => {
    await loginPage.openInventoryDirectly();

    await expect(loginPage.error).toContainText(
      /only access '\/inventory\.html' when you are logged in/,
    );
    await expect(page).not.toHaveURL(/inventory\.html/);
  });
});
