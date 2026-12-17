import { type Page, type Locator } from '@playwright/test';

export class AddRemoveElementsPage {
  readonly deleteButtons: Locator;
  private readonly addButton: Locator;

  constructor(private readonly page: Page) {
    this.deleteButtons = page.getByRole('button', { name: 'Delete' });
    this.addButton = page.getByRole('button', { name: 'Add Element' });
  }

  async open(): Promise<void> {
    await this.page.goto('/add_remove_elements/');
  }

  async addElement(): Promise<void> {
    await this.addButton.click();
  }

  async deleteFirst(): Promise<void> {
    await this.deleteButtons.first().click();
  }
}
