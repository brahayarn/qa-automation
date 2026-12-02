import { test, expect, type Page } from '@playwright/test';

const addButton = (page: Page) =>
  page.getByRole('button', { name: 'Add Element' });
const deleteButtons = (page: Page) =>
  page.getByRole('button', { name: 'Delete' });

async function addElements(page: Page, amount: number) {
  for (let count = 1; count <= amount; count++) {
    await addButton(page).click();
    await expect(deleteButtons(page)).toHaveCount(count);
  }
}

test.describe('Додавання та видалення елементів (варіант 1)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/add_remove_elements/');
  });

  test('додавання п’яти елементів збільшує кількість кнопок Delete після кожної операції', async ({
    page,
  }) => {
    await expect(deleteButtons(page)).toHaveCount(0);

    await addElements(page, 5);

    await expect(deleteButtons(page)).toHaveCount(5);
  });

  test('видалення двох із п’яти елементів зменшує кількість після кожної операції', async ({
    page,
  }) => {
    await addElements(page, 5);

    await deleteButtons(page).first().click();
    await expect(deleteButtons(page)).toHaveCount(4);

    await deleteButtons(page).first().click();
    await expect(deleteButtons(page)).toHaveCount(3);
  });
});
