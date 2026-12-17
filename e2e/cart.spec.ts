import { test, expect } from './fixtures';

const BACKPACK = { name: 'Sauce Labs Backpack', price: '$29.99' };
const BIKE_LIGHT = { name: 'Sauce Labs Bike Light', price: '$9.99' };

test.describe('Кошик', () => {
  test('порожній кошик не містить товарів і позначений як порожній', async ({
    cartPage,
  }) => {
    await cartPage.open();
    await expect(cartPage.title).toHaveText('Your Cart');
    await expect(cartPage.items).toHaveCount(0);
    await expect(cartPage.header.cartBadge).toHaveCount(0);
    await expect(cartPage.header.cartLink).toHaveAccessibleName('Cart, empty');
  });

  test('кошик з одним товаром показує кількість, назву, ціну та кнопку видалення', async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.product(BACKPACK.name).addToCart();
    await cartPage.open();
    await expect(cartPage.items).toHaveCount(1);
    const item = cartPage.item(BACKPACK.name);
    await expect(item.quantity).toHaveText('1');
    await expect(item.name).toHaveText(BACKPACK.name);
    await expect(item.price).toHaveText(BACKPACK.price);
    await expect(item.description).not.toBeEmpty();
    await expect(cartPage.removeButtons).toHaveCount(1);
  });

  test('кошик з двома товарами показує обидва з їхніми цінами', async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.product(BACKPACK.name).addToCart();
    await inventoryPage.product(BIKE_LIGHT.name).addToCart();
    await expect(inventoryPage.header.cartBadge).toHaveText('2');
    await cartPage.open();
    await expect(cartPage.items).toHaveCount(2);
    await expect(cartPage.item(BACKPACK.name).price).toHaveText(BACKPACK.price);
    await expect(cartPage.item(BIKE_LIGHT.name).price).toHaveText(
      BIKE_LIGHT.price,
    );
    await expect(cartPage.removeButtons).toHaveCount(2);
  });

  test('видалення одного товару лишає інший і зменшує лічильник', async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.product(BACKPACK.name).addToCart();
    await inventoryPage.product(BIKE_LIGHT.name).addToCart();
    await cartPage.open();
    await cartPage.item(BACKPACK.name).remove();
    await expect(cartPage.items).toHaveCount(1);
    await expect(cartPage.names).toHaveText([BIKE_LIGHT.name]);
    await expect(cartPage.header.cartBadge).toHaveText('1');
  });

  test('видалення останнього товару робить кошик порожнім', async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.product(BACKPACK.name).addToCart();
    await cartPage.open();
    await cartPage.item(BACKPACK.name).remove();
    await expect(cartPage.items).toHaveCount(0);
    await expect(cartPage.header.cartBadge).toHaveCount(0);
    await expect(cartPage.header.cartLink).toHaveAccessibleName('Cart, empty');
  });

  test('кнопка Continue Shopping повертає до каталогу', async ({
    inventoryPage,
    cartPage,
    page,
  }) => {
    await cartPage.open();
    await cartPage.continueShopping();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('вміст кошика зберігається після перезавантаження сторінки', async ({
    inventoryPage,
    cartPage,
    page,
  }) => {
    await inventoryPage.product(BACKPACK.name).addToCart();
    await cartPage.open();
    await page.reload();
    await expect(cartPage.names).toHaveText([BACKPACK.name]);
    await expect(cartPage.header.cartBadge).toHaveText('1');
  });
});
