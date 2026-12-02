import { test, expect } from '@playwright/test';
import { USERS } from './data';
import { loginAs } from './helpers';

test.describe('Очікування динамічного вмісту', () => {
  test('повільний користувач бачить у каталозі шість товарів', async ({
    page,
  }) => {
    await loginAs(page, USERS.slow);

    await expect(page.getByTestId('inventory-item')).toHaveCount(6);
  });

  test('зображення товару із затриманою мережею з’являється в каталозі', async ({
    page,
  }) => {
    await page.route('**/assets/*.jpg', async (route) => {
      await new Promise((resolve) =>
        setTimeout(resolve, 500 + Math.random() * 2000),
      );
      await route.continue();
    });
    await loginAs(page);

    const image = page.getByRole('img', { name: 'Sauce Labs Backpack' });
    await expect
      .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
  });
});
