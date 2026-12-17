import { type Page, type Locator } from '@playwright/test';
import { CheckoutPage } from './checkout.page';
import { CartItem } from '../components/cart-item.component';
import { Header } from '../components/header.component';

export class CartPage {
  readonly header: Header;
  readonly title: Locator;
  readonly items: Locator;
  readonly names: Locator;
  readonly removeButtons: Locator;
  private readonly checkoutButton: Locator;
  private readonly continueButton: Locator;

  constructor(private readonly page: Page) {
    this.header = new Header(page.getByTestId('primary-header'));
    this.title = page.getByTestId('title');
    this.items = page.getByTestId('inventory-item');
    this.names = page.getByTestId('inventory-item-name');
    this.removeButtons = page.getByRole('button', { name: 'Remove' });
    this.checkoutButton = page.getByTestId('checkout');
    this.continueButton = page.getByTestId('continue-shopping');
  }

  async open(): Promise<void> {
    await this.page.goto('/cart.html');
  }

  item(name: string): CartItem {
    return new CartItem(this.items.filter({ hasText: name }));
  }

  async checkout(): Promise<CheckoutPage> {
    await this.checkoutButton.click();
    return new CheckoutPage(this.page);
  }

  async continueShopping(): Promise<void> {
    await this.continueButton.click();
  }
}
