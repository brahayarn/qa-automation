import { type Locator } from '@playwright/test';

export class TableRow {
  readonly email: Locator;
  readonly due: Locator;

  constructor(readonly root: Locator) {
    this.email = root.getByRole('cell').nth(2);
    this.due = root.getByRole('cell').nth(3);
  }
}
