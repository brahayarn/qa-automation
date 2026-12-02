import { type Locator } from '@playwright/test';
import { CartPage } from '../pages/cart.page';

export class Header {
  readonly cartBadge: Locator;
  private readonly cartLink: Locator;

  constructor(private readonly root: Locator) {
    this.cartBadge = root.getByTestId('shopping-cart-badge');
    this.cartLink = root.getByTestId('shopping-cart-link');
  }

  async openCart(): Promise<CartPage> {
    await this.cartLink.click();
    return new CartPage(this.root.page());
  }
}
