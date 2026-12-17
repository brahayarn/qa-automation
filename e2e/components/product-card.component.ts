import { type Locator } from '@playwright/test';
import { ProductDetailsPage } from '../pages/product-details.page';

export interface ProductData {
  name: string;
  price: string;
  description: string;
}

export class ProductCard {
  readonly name: Locator;
  readonly price: Locator;
  readonly description: Locator;
  readonly image: Locator;
  private readonly addButton: Locator;
  private readonly removeButton: Locator;

  constructor(readonly root: Locator) {
    this.name = root.getByTestId('inventory-item-name');
    this.price = root.getByTestId('inventory-item-price');
    this.description = root.getByTestId('inventory-item-desc');
    this.image = root.getByRole('img');
    this.addButton = root.getByRole('button', { name: 'Add to cart' });
    this.removeButton = root.getByRole('button', { name: 'Remove' });
  }

  async addToCart(): Promise<void> {
    await this.addButton.click();
  }

  async remove(): Promise<void> {
    await this.removeButton.click();
  }

  async read(): Promise<ProductData> {
    return {
      name: (await this.name.textContent()) ?? '',
      price: (await this.price.textContent()) ?? '',
      description: (await this.description.textContent()) ?? '',
    };
  }

  async imageWidth(): Promise<number> {
    return this.image.evaluate((img: HTMLImageElement) => img.naturalWidth);
  }

  async openDetails(): Promise<ProductDetailsPage> {
    await this.name.click();
    const details = new ProductDetailsPage(this.root.page());
    await details.waitUntilLoaded();
    return details;
  }
}
