import { test, expect } from '../fixtures';
import { type AddRemoveElementsPage } from '../pages/the-internet/add-remove-elements.page';

async function addElements(elements: AddRemoveElementsPage, amount: number) {
  for (let count = 1; count <= amount; count++) {
    await elements.addElement();
    await expect(elements.deleteButtons).toHaveCount(count);
  }
}

test.describe('Додавання та видалення елементів', () => {
  test('додавання п’яти елементів збільшує кількість кнопок Delete після кожної операції', async ({
    addRemoveElementsPage,
  }) => {
    await expect(addRemoveElementsPage.deleteButtons).toHaveCount(0);

    await addElements(addRemoveElementsPage, 5);

    await expect(addRemoveElementsPage.deleteButtons).toHaveCount(5);
  });

  test('видалення двох із п’яти елементів зменшує кількість після кожної операції', async ({
    addRemoveElementsPage,
  }) => {
    await addElements(addRemoveElementsPage, 5);

    await addRemoveElementsPage.deleteFirst();
    await expect(addRemoveElementsPage.deleteButtons).toHaveCount(4);

    await addRemoveElementsPage.deleteFirst();
    await expect(addRemoveElementsPage.deleteButtons).toHaveCount(3);
  });
});
