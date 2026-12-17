import { type Page, type Locator } from '@playwright/test';

export class CheckboxesPage {
  readonly boxes: Locator;
  readonly first: Locator;
  readonly last: Locator;

  constructor(private readonly page: Page) {
    this.boxes = page.getByRole('checkbox');
    this.first = this.boxes.first();
    this.last = this.boxes.last();
  }

  async open(): Promise<void> {
    await this.page.goto('/checkboxes');
  }

  async setFirst(checked: boolean): Promise<void> {
    await this.first.setChecked(checked);
  }

  async setLast(checked: boolean): Promise<void> {
    await this.last.setChecked(checked);
  }

  async clickFirst(): Promise<void> {
    await this.first.click();
  }
}
