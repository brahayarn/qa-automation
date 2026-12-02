import { type Page, type Locator } from '@playwright/test';
import { InventoryPage } from './inventory.page';

export class LoginPage {
  private readonly username: Locator;
  private readonly password: Locator;
  private readonly submit: Locator;
  readonly error: Locator;

  constructor(private readonly page: Page) {
    this.username = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.submit = page.getByRole('button', { name: 'Login' });
    this.error = page.getByTestId('error');
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async openInventoryDirectly(): Promise<void> {
    await this.page.goto('/inventory.html');
  }

  async loginAs(username: string, password: string): Promise<InventoryPage> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.submit.click();
    return new InventoryPage(this.page);
  }
}
