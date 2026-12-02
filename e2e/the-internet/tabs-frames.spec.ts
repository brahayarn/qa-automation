import { test, expect } from '../fixtures';
import { makeText } from '../data/factories';

test.describe('Вкладки та фрейми', () => {
  test('відкриття посилання в новій вкладці', async ({ windowsPage }) => {
    const newWindow = await windowsPage.openNewWindow();

    await expect(newWindow.heading).toBeVisible();
    await expect(windowsPage.heading).toBeVisible();

    await newWindow.close();
  });

  test('введення тексту у вбудованому редакторі', async ({ iframePage }) => {
    const text = makeText(4);

    await iframePage.replaceText(text);

    await expect(iframePage.editor).toContainText(text);
  });
});
