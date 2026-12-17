import { test, expect } from '../fixtures';

test.describe('Таблиця даних', () => {
  test('таблиця містить очікувану кількість рядків', async ({ tablesPage }) => {
    await expect(tablesPage.rows).toHaveCount(4);
  });

  test('пошук рядка за вмістом комірки', async ({ tablesPage }) => {
    const row = tablesPage.row('Conway');

    await expect(row.email).toHaveText('tconway@earthlink.net');
    await expect(row.due).toHaveText('$50.00');
  });

  test('сортування за прізвищем упорядковує стовпець', async ({
    tablesPage,
  }) => {
    await expect(tablesPage.lastNames).toHaveCount(4);
    const before = await tablesPage.lastNames.allTextContents();
    expect(before).not.toEqual([...before].sort());

    await tablesPage.sortByLastName();

    await expect
      .poll(() => tablesPage.lastNames.allTextContents())
      .toEqual([...before].sort());
  });

  test('сума значень стовпця Due відповідає очікуваній', async ({
    tablesPage,
  }) => {
    await expect(tablesPage.rows).toHaveCount(4);

    const amounts = await tablesPage.dueAmounts();

    expect(amounts.reduce((sum, n) => sum + n, 0)).toBeCloseTo(251, 2);
  });
});
