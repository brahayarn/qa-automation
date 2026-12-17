import { test, expect } from './fixtures';
import { PRODUCTS } from './data/products';

test.describe('Сторінка деталей товару (варіант 1)', () => {
  for (const name of PRODUCTS) {
    test(`дані картки «${name}» збігаються з даними на сторінці деталей`, async ({
      inventoryPage,
    }) => {
      const card = inventoryPage.product(name);
      await expect(card.name).toBeVisible();
      const expected = await card.read();

      const details = await card.openDetails();

      await expect(details.product.name).toHaveText(expected.name);
      await expect(details.product.price).toHaveText(expected.price);
      await expect(details.product.description).toHaveText(
        expected.description,
      );
    });
  }

  test('кнопка на сторінці деталей додає товар до кошика й змінює напис', async ({
    inventoryPage,
  }) => {
    const details = await inventoryPage.product(PRODUCTS[0]).openDetails();
    await expect(details.header.cartBadge).toHaveCount(0);

    await details.product.addToCart();

    await expect(details.header.cartBadge).toHaveText('1');
    await expect(details.product.removeButton).toBeVisible();
    await expect(details.product.addButton).toHaveCount(0);
  });

  test('після повернення зі сторінки деталей каталог показує всі товари', async ({
    inventoryPage,
  }) => {
    const details = await inventoryPage.product(PRODUCTS[1]).openDetails();

    const inventory = await details.backToProducts();

    await expect(inventory.cards).toHaveCount(PRODUCTS.length);
  });
});
