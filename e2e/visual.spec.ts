import { test, expect } from './fixtures';
import { USERS } from './data/users';
import { makeCustomer } from './data/factories';

const SNAPSHOT_OPTIONS = {
  fullPage: true,
  animations: 'disabled',
  maxDiffPixelRatio: 0.01,
} as const;

test.describe('Візуальна регресія', () => {
  test(
    'сторінка каталогу',
    { tag: '@visual' },
    async ({ page, inventoryPage }) => {
      await expect(inventoryPage.cards).toHaveCount(6);
      await expect(page).toHaveScreenshot('inventory.png', SNAPSHOT_OPTIONS);
    },
  );

  test(
    'форма даних покупця із замаскованими полями',
    { tag: '@visual' },
    async ({ page, inventoryPage, cartPage, checkoutPage }) => {
      await inventoryPage.product('Sauce Labs Backpack').addToCart();
      await cartPage.open();
      await cartPage.checkout();
      await checkoutPage.typeCustomer(makeCustomer());
      await expect(page).toHaveScreenshot('checkout-form.png', {
        ...SNAPSHOT_OPTIONS,
        mask: checkoutPage.customerFields,
      });
    },
  );

  test.describe('користувач problem_user', () => {
    test.use({ storageState: { cookies: [], origins: [] } });

    test(
      'каталог відрізняється від еталона стандартного користувача',
      { tag: '@visual' },
      async ({ page, loginPage }) => {
        await loginPage.open();
        const inventory = await loginPage.loginAs(
          USERS.problem.username,
          USERS.problem.password,
        );
        await expect(inventory.cards).toHaveCount(6);
        await expect(page).not.toHaveScreenshot(
          'inventory.png',
          SNAPSHOT_OPTIONS,
        );
      },
    );
  });
});
