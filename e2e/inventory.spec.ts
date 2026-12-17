import { test, expect } from './fixtures';

test.describe('Каталог товарів', () => {
  test(
    'каталог містить шість товарів',
    { tag: '@smoke' },
    async ({ inventoryPage }) => {
      await expect(inventoryPage.cards).toHaveCount(6);
    },
  );

  test('сортування за зростанням ціни впорядковує список', async ({
    inventoryPage,
  }) => {
    await inventoryPage.sortBy('lohi');

    await expect(inventoryPage.itemPrices).toHaveText([
      '$7.99',
      '$9.99',
      '$15.99',
      '$15.99',
      '$29.99',
      '$49.99',
    ]);
  });

  test(
    'додавання товару оновлює лічильник кошика',
    { tag: '@smoke' },
    async ({ inventoryPage }) => {
      await expect(inventoryPage.header.cartBadge).toHaveCount(0);

      await inventoryPage.product('Sauce Labs Backpack').addToCart();

      await expect(inventoryPage.header.cartBadge).toHaveText('1');
    },
  );

  test('видалення товару очищає лічильник', async ({ inventoryPage }) => {
    const card = inventoryPage.product('Sauce Labs Bike Light');

    await card.addToCart();
    await expect(inventoryPage.header.cartBadge).toHaveText('1');

    await card.remove();
    await expect(inventoryPage.header.cartBadge).toHaveCount(0);
  });
});
