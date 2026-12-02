import { type Page, type Locator } from '@playwright/test';
import { CheckoutPage } from './checkout.page';

export class CartPage {
  readonly items: Locator;
  private readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.items = page.getByTestId('inventory-item');
    this.checkoutButton = page.getByTestId('checkout');
  }

  async checkout(): Promise<CheckoutPage> {
    await this.checkoutButton.click();
    return new CheckoutPage(this.page);
  }
}
