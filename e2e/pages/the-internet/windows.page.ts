import { type Page, type Locator } from '@playwright/test';

export class NewWindowPage {
  readonly heading: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'New Window' });
  }

  async waitUntilLoaded(): Promise<void> {
    await this.page.waitForLoadState();
  }

  async close(): Promise<void> {
    await this.page.close();
  }
}

export class WindowsPage {
  readonly heading: Locator;
  private readonly link: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Opening a new window' });
    this.link = page.getByRole('link', { name: 'Click Here' });
  }

  async open(): Promise<void> {
    await this.page.goto('/windows');
  }

  async openNewWindow(): Promise<NewWindowPage> {
    const pagePromise = this.page.context().waitForEvent('page');
    await this.link.click();
    const newWindow = new NewWindowPage(await pagePromise);
    await newWindow.waitUntilLoaded();
    return newWindow;
  }
}
