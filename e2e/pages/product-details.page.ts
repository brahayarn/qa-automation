import { type Page, type Locator } from '@playwright/test';
import { ProductDetails } from '../components/product-details.component';
import { Header } from '../components/header.component';
import { InventoryPage } from './inventory.page';

export class ProductDetailsPage {
  readonly header: Header;
  readonly product: ProductDetails;
  private readonly backButton: Locator;

  constructor(private readonly page: Page) {
    this.header = new Header(page.getByTestId('primary-header'));
    this.product = new ProductDetails(page.getByTestId('inventory-item'));
    this.backButton = page.getByTestId('back-to-products');
  }

  async waitUntilLoaded(): Promise<void> {
    await this.backButton.waitFor();
  }

  async backToProducts(): Promise<InventoryPage> {
    await this.backButton.click();
    return new InventoryPage(this.page);
  }
}
