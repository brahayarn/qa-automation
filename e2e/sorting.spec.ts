import { test, expect } from '@playwright/test';
import { loginAs } from './helpers';

test.describe('Сортування каталогу (варіант 1)', () => {
  test.beforeEach(async ({ page }) => {
    await loginAs(page);
  });

  test('сортування за спаданням ціни впорядковує список від найдорожчого', async ({
    page,
  }) => {
    await page.getByTestId('product-sort-container').selectOption('hilo');

    await expect(page.getByTestId('inventory-item-price')).toHaveText([
      '$49.99',
      '$29.99',
      '$15.99',
      '$15.99',
      '$9.99',
      '$7.99',
    ]);
  });

  test('сортування за назвою від Z до A ставить на початок і в кінець крайні назви', async ({
    page,
  }) => {
    await page.getByTestId('product-sort-container').selectOption('za');

    const names = page.getByTestId('inventory-item-name');
    await expect(names.first()).toHaveText('Test.allTheThings() T-Shirt (Red)');
    await expect(names.last()).toHaveText('Sauce Labs Backpack');
  });
});
