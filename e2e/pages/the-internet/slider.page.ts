import { type Page, type Locator } from '@playwright/test';

export class SliderPage {
  readonly slider: Locator;
  readonly value: Locator;

  constructor(private readonly page: Page) {
    this.slider = page.getByRole('slider');
    this.value = page.locator('#range');
  }

  async open(): Promise<void> {
    await this.page.goto('/horizontal_slider');
  }

  async moveRight(steps: number): Promise<void> {
    await this.slider.focus();
    for (let i = 0; i < steps; i++) {
      await this.slider.press('ArrowRight');
    }
  }
}
