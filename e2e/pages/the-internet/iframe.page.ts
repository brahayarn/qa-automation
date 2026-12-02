import { type Page, type Locator } from '@playwright/test';

export class IframePage {
  readonly editor: Locator;

  constructor(private readonly page: Page) {
    this.editor = page.frameLocator('#mce_0_ifr').locator('#tinymce');
  }

  async open(): Promise<void> {
    await this.page.goto('/iframe');
  }

  async replaceText(text: string): Promise<void> {
    await this.editor.click();
    await this.page.keyboard.press('ControlOrMeta+A');
    await this.page.keyboard.type(text);
  }
}
