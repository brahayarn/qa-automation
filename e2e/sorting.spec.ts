import { test, expect } from './fixtures';

test.describe('Сортування каталогу', () => {
  test('сортування за спаданням ціни впорядковує список від найдорожчого', async ({
    inventoryPage,
  }) => {
    await inventoryPage.sortBy('hilo');

    await expect(inventoryPage.itemPrices).toHaveText([
      '$49.99',
      '$29.99',
      '$15.99',
      '$15.99',
      '$9.99',
      '$7.99',
    ]);
  });

  test('сортування за назвою від Z до A ставить на початок і в кінець крайні назви', async ({
    inventoryPage,
  }) => {
    await inventoryPage.sortBy('za');

    await expect(inventoryPage.itemNames.first()).toHaveText(
      'Test.allTheThings() T-Shirt (Red)',
    );
    await expect(inventoryPage.itemNames.last()).toHaveText(
      'Sauce Labs Backpack',
    );
  });
});
