import { type Locator } from '@playwright/test';

export class CartItem {
  readonly name: Locator;
  readonly price: Locator;
  readonly quantity: Locator;
  readonly description: Locator;
  private readonly removeButton: Locator;

  constructor(readonly root: Locator) {
    this.name = root.getByTestId('inventory-item-name');
    this.price = root.getByTestId('inventory-item-price');
    this.quantity = root.getByTestId('item-quantity');
    this.description = root.getByTestId('inventory-item-desc');
    this.removeButton = root.getByRole('button', { name: 'Remove' });
  }

  async remove(): Promise<void> {
    await this.removeButton.click();
  }
}
