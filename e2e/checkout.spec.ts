import { test, expect } from './fixtures';
import { makeCustomer } from './data/factories';

test.describe('Оформлення замовлення', () => {
  test(
    'оформлення замовлення завершується подякою',
    { tag: '@smoke' },
    async ({ inventoryPage, cartPage, checkoutPage }) => {
      await test.step('Додати товар у кошик', async () => {
        await inventoryPage.product('Sauce Labs Bike Light').addToCart();
      });

      await test.step('Відкрити кошик і перевірити вміст', async () => {
        await inventoryPage.header.openCart();
        await expect(cartPage.items).toHaveCount(1);
      });

      await test.step('Перейти до оформлення й заповнити дані покупця', async () => {
        await cartPage.checkout();
        await checkoutPage.fillCustomer(makeCustomer());
      });

      await test.step('Завершити замовлення', async () => {
        await checkoutPage.finish();
      });

      await test.step('Перевірити подяку за замовлення', async () => {
        await expect(checkoutPage.completeHeader).toHaveText(
          'Thank you for your order!',
        );
      });
    },
  );

  test('порожнє прізвище блокує оформлення', async ({
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await inventoryPage.product('Sauce Labs Onesie').addToCart();
    await inventoryPage.header.openCart();
    await cartPage.checkout();

    await checkoutPage.fillCustomer(makeCustomer({ lastName: '' }));

    await expect(checkoutPage.error).toContainText(/Last Name is required/);
    await expect(checkoutPage.completeHeader).toHaveCount(0);
  });
});
