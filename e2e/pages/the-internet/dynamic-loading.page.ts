import { type Page, type Locator } from '@playwright/test';

export class DynamicLoadingPage {
  readonly finish: Locator;
  readonly loading: Locator;
  private readonly startButton: Locator;

  constructor(private readonly page: Page) {
    this.finish = page.locator('#finish');
    this.loading = page.locator('#loading');
    this.startButton = page.getByRole('button', { name: 'Start' });
  }

  async open(): Promise<void> {
    await this.page.goto('/dynamic_loading/2');
  }

  async start(): Promise<void> {
    await this.startButton.click();
  }
}
