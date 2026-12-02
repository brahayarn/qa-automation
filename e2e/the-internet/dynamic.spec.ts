import { test, expect } from '../fixtures';

test('елемент з’являється після динамічного завантаження', async ({
  dynamicLoadingPage,
}) => {
  await dynamicLoadingPage.start();

  await expect(dynamicLoadingPage.finish).toBeVisible({ timeout: 15_000 });
  await expect(dynamicLoadingPage.finish).toHaveText('Hello World!');
  await expect(dynamicLoadingPage.loading).toBeHidden();
});
