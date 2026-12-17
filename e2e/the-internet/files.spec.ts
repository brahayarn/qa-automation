import { test, expect } from '@playwright/test';
import path from 'node:path';
import fs from 'node:fs';

test.describe('Файлові операції', () => {
  test('вивантаження файлу на сервер', async ({ page }) => {
    await page.goto('/upload');
    const filePath = path.join(
      import.meta.dirname,
      'files',
      'upload-sample.txt',
    );

    await page.locator('#file-upload').setInputFiles(filePath);
    await page.getByRole('button', { name: 'Upload' }).click();

    await expect(
      page.getByRole('heading', { name: 'File Uploaded!' }),
    ).toBeVisible();
    await expect(page.locator('#uploaded-files')).toHaveText(
      'upload-sample.txt',
    );
  });

  test('завантаження файлу зі сторінки', async ({ page }) => {
    await page.goto('/download');
    const link = page.locator('.example').getByRole('link').first();
    const fileName = (await link.textContent())?.trim() ?? '';
    expect(fileName).not.toBe('');

    const downloadPromise = page.waitForEvent('download');
    await link.click();
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toBe(fileName);
    const target = path.join(
      test.info().outputDir,
      download.suggestedFilename(),
    );
    await download.saveAs(target);

    expect(fs.existsSync(target)).toBe(true);
    expect(fs.statSync(target).size).toBeGreaterThan(0);
  });
});
