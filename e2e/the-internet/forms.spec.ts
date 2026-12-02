import { test, expect } from '@playwright/test';

test.describe('Елементи форм', () => {
  test('вибір значення у випадному списку', async ({ page }) => {
    await page.goto('/dropdown');
    const dropdown = page.getByRole('combobox');

    await dropdown.selectOption('2');

    await expect(dropdown).toHaveValue('2');
    await expect(dropdown.locator('option:checked')).toHaveText('Option 2');
  });

  test('керування станом прапорців', async ({ page }) => {
    await page.goto('/checkboxes');
    const boxes = page.getByRole('checkbox');
    await expect(boxes).toHaveCount(2);

    await boxes.first().check();
    await boxes.last().uncheck();

    await expect(boxes.first()).toBeChecked();
    await expect(boxes.last()).not.toBeChecked();
  });

  test('повторний check() не змінює стан, а click() перемикає його', async ({
    page,
  }) => {
    await page.goto('/checkboxes');
    const box = page.getByRole('checkbox').first();
    await expect(box).not.toBeChecked();

    await box.check();
    await box.check();
    await expect(box).toBeChecked();

    await box.click();
    await expect(box).not.toBeChecked();
  });

  test('переміщення повзунка клавіатурою', async ({ page }) => {
    await page.goto('/horizontal_slider');
    const slider = page.getByRole('slider');

    await slider.focus();
    for (let i = 0; i < 3; i++) {
      await slider.press('ArrowRight');
    }

    await expect(slider).toHaveValue('1.5');
    await expect(page.locator('#range')).toHaveText('1.5');
  });
});
