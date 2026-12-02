import { type Page, type Locator, type Dialog } from '@playwright/test';

export interface DialogInfo {
  type: string;
  message: string;
}

export class DialogsPage {
  readonly result: Locator;
  private readonly alertButton: Locator;
  private readonly confirmButton: Locator;
  private readonly promptButton: Locator;

  constructor(private readonly page: Page) {
    this.result = page.locator('#result');
    this.alertButton = page.getByRole('button', { name: 'Click for JS Alert' });
    this.confirmButton = page.getByRole('button', {
      name: 'Click for JS Confirm',
    });
    this.promptButton = page.getByRole('button', {
      name: 'Click for JS Prompt',
    });
  }

  async open(): Promise<void> {
    await this.page.goto('/javascript_alerts');
  }

  acceptNextDialog(text?: string): Promise<DialogInfo> {
    return this.handleNextDialog(async (dialog) => dialog.accept(text));
  }

  dismissNextDialog(): Promise<DialogInfo> {
    return this.handleNextDialog(async (dialog) => dialog.dismiss());
  }

  async showAlert(): Promise<void> {
    await this.alertButton.click();
  }

  async showConfirm(): Promise<void> {
    await this.confirmButton.click();
  }

  async showPrompt(): Promise<void> {
    await this.promptButton.click();
  }

  private handleNextDialog(
    action: (dialog: Dialog) => Promise<void>,
  ): Promise<DialogInfo> {
    return new Promise((resolve) => {
      this.page.once('dialog', async (dialog) => {
        const info = { type: dialog.type(), message: dialog.message() };
        await action(dialog);
        resolve(info);
      });
    });
  }
}
