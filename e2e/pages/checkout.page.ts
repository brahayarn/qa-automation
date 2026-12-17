import { type Page, type Locator } from '@playwright/test';
import { type Customer } from '../data/factories';

export class CheckoutPage {
  readonly error: Locator;
  readonly completeHeader: Locator;
  readonly customerFields: Locator[];
  private readonly firstName: Locator;
  private readonly lastName: Locator;
  private readonly postalCode: Locator;
  private readonly continueButton: Locator;
  private readonly finishButton: Locator;

  constructor(page: Page) {
    this.error = page.getByTestId('error');
    this.completeHeader = page.getByTestId('complete-header');
    this.firstName = page.getByTestId('firstName');
    this.lastName = page.getByTestId('lastName');
    this.postalCode = page.getByTestId('postalCode');
    this.customerFields = [this.firstName, this.lastName, this.postalCode];
    this.continueButton = page.getByTestId('continue');
    this.finishButton = page.getByTestId('finish');
  }

  async typeCustomer(customer: Customer): Promise<void> {
    await this.firstName.fill(customer.firstName);
    await this.lastName.fill(customer.lastName);
    await this.postalCode.fill(customer.postalCode);
  }

  async fillCustomer(customer: Customer): Promise<void> {
    await this.typeCustomer(customer);
    await this.continueButton.click();
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}
