import { type Page, type Locator } from '@playwright/test';

export class UploadPage {
  readonly heading: Locator;
  readonly uploadedFiles: Locator;
  private readonly fileInput: Locator;
  private readonly uploadButton: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'File Uploaded!' });
    this.uploadedFiles = page.locator('#uploaded-files');
    this.fileInput = page.locator('#file-upload');
    this.uploadButton = page.getByRole('button', { name: 'Upload' });
  }

  async open(): Promise<void> {
    await this.page.goto('/upload');
  }

  async upload(filePath: string): Promise<void> {
    await this.fileInput.setInputFiles(filePath);
    await this.uploadButton.click();
  }
}
