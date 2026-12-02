import { type Page, type Locator } from '@playwright/test';
import { TableRow } from '../../components/table-row.component';

export class TablesPage {
  readonly rows: Locator;
  readonly lastNames: Locator;
  private readonly lastNameHeader: Locator;
  private readonly dues: Locator;

  constructor(private readonly page: Page) {
    const table = page.locator('#table1');
    this.rows = table.locator('tbody tr');
    this.lastNames = table.locator('tbody tr td:first-child');
    this.dues = table.locator('tbody tr td:nth-child(4)');
    this.lastNameHeader = table.getByRole('columnheader', {
      name: 'Last Name',
    });
  }

  async open(): Promise<void> {
    await this.page.goto('/tables');
  }

  row(lastName: string): TableRow {
    return new TableRow(this.rows.filter({ hasText: lastName }));
  }

  async sortByLastName(): Promise<void> {
    await this.lastNameHeader.click();
  }

  async dueAmounts(): Promise<number[]> {
    const texts = await this.dues.allTextContents();
    return texts.map((text) => Number(text.replace('$', '')));
  }
}
