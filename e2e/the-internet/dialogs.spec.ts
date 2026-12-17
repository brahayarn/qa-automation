import { test, expect } from '../fixtures';
import { makeText } from '../data/factories';

test.describe('Діалоги JavaScript', () => {
  test('просте повідомлення', async ({ dialogsPage }) => {
    const dialog = dialogsPage.acceptNextDialog();

    await dialogsPage.showAlert();

    expect(await dialog).toEqual({ type: 'alert', message: 'I am a JS Alert' });
    await expect(dialogsPage.result).toHaveText(
      'You successfully clicked an alert',
    );
  });

  test('скасування підтвердження', async ({ dialogsPage }) => {
    const dialog = dialogsPage.dismissNextDialog();

    await dialogsPage.showConfirm();

    expect((await dialog).type).toBe('confirm');
    await expect(dialogsPage.result).toHaveText('You clicked: Cancel');
  });

  test('введення значення у запиті', async ({ dialogsPage }) => {
    const text = makeText();
    const dialog = dialogsPage.acceptNextDialog(text);

    await dialogsPage.showPrompt();

    expect((await dialog).type).toBe('prompt');
    await expect(dialogsPage.result).toHaveText(`You entered: ${text}`);
  });
});
