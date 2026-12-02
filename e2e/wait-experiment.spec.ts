import { test, expect } from './fixtures';
import { USERS } from './data/users';

test.describe('Очікування динамічного вмісту', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('повільний користувач бачить у каталозі шість товарів', async ({
    loginPage,
  }) => {
    await loginPage.open();

    const inventory = await loginPage.loginAs(
      USERS.slow.username,
      USERS.slow.password,
    );

    await expect(inventory.cards).toHaveCount(6);
  });

  test('зображення товару із затриманою мережею з’являється в каталозі', async ({
    page,
    loginPage,
  }) => {
    await page.route('**/assets/*.jpg', async (route) => {
      await new Promise((resolve) =>
        setTimeout(resolve, 500 + Math.random() * 2000),
      );
      await route.continue();
    });
    await loginPage.open();

    const inventory = await loginPage.loginAs(
      USERS.standard.username,
      USERS.standard.password,
    );

    await expect
      .poll(() => inventory.product('Sauce Labs Backpack').imageWidth())
      .toBeGreaterThan(0);
  });
});
