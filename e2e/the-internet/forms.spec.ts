import { test, expect } from '../fixtures';

test.describe('Елементи форм', () => {
  test('вибір значення у випадному списку', async ({ dropdownPage }) => {
    await dropdownPage.select('2');

    await expect(dropdownPage.dropdown).toHaveValue('2');
    await expect(dropdownPage.selectedOption).toHaveText('Option 2');
  });

  test('керування станом прапорців', async ({ checkboxesPage }) => {
    await expect(checkboxesPage.boxes).toHaveCount(2);

    await checkboxesPage.setFirst(true);
    await checkboxesPage.setLast(false);

    await expect(checkboxesPage.first).toBeChecked();
    await expect(checkboxesPage.last).not.toBeChecked();
  });

  test('повторне встановлення стану не змінює його, а click() перемикає', async ({
    checkboxesPage,
  }) => {
    await expect(checkboxesPage.first).not.toBeChecked();

    await checkboxesPage.setFirst(true);
    await checkboxesPage.setFirst(true);
    await expect(checkboxesPage.first).toBeChecked();

    await checkboxesPage.clickFirst();
    await expect(checkboxesPage.first).not.toBeChecked();
  });

  test('переміщення повзунка клавіатурою', async ({ sliderPage }) => {
    await sliderPage.moveRight(3);

    await expect(sliderPage.slider).toHaveValue('1.5');
    await expect(sliderPage.value).toHaveText('1.5');
  });
});
