import { type Page, type Locator, type Download } from '@playwright/test';

export interface DownloadedFile {
  fileName: string;
  download: Download;
}

export class DownloadPage {
  private readonly firstLink: Locator;

  constructor(private readonly page: Page) {
    this.firstLink = page.locator('.example').getByRole('link').first();
  }

  async open(): Promise<void> {
    await this.page.goto('/download');
  }

  async downloadFirst(): Promise<DownloadedFile> {
    const fileName = ((await this.firstLink.textContent()) ?? '').trim();
    const downloadPromise = this.page.waitForEvent('download');
    await this.firstLink.click();
    return { fileName, download: await downloadPromise };
  }
}
