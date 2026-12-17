import { test, expect } from '@playwright/test';

test.describe('Таблиця даних', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/tables');
  });

  test('таблиця містить очікувану кількість рядків', async ({ page }) => {
    await expect(page.locator('#table1 tbody tr')).toHaveCount(4);
  });

  test('пошук рядка за вмістом комірки', async ({ page }) => {
    const row = page.locator('#table1 tbody tr').filter({ hasText: 'Conway' });

    await expect(row.getByRole('cell').nth(2)).toHaveText(
      'tconway@earthlink.net',
    );
    await expect(row.getByRole('cell').nth(3)).toHaveText('$50.00');
  });

  test('сортування за прізвищем упорядковує стовпець', async ({ page }) => {
    const column = page.locator('#table1 tbody tr td:first-child');
    await expect(column).toHaveCount(4);
    const before = await column.allTextContents();
    expect(before).not.toEqual([...before].sort());

    await page
      .locator('#table1')
      .getByRole('columnheader', { name: 'Last Name' })
      .click();

    await expect
      .poll(() => column.allTextContents())
      .toEqual([...before].sort());
  });

  test('сума значень стовпця Due відповідає очікуваній', async ({ page }) => {
    await expect(page.locator('#table1 tbody tr')).toHaveCount(4);

    const amounts = await page
      .locator('#table1 tbody tr td:nth-child(4)')
      .allTextContents();
    const total = amounts
      .map((t) => Number(t.replace('$', '')))
      .reduce((sum, n) => sum + n, 0);

    expect(total).toBeCloseTo(251, 2);
  });
});
