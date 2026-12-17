import { test, expect } from '../fixtures';
import path from 'node:path';
import fs from 'node:fs';

test.describe('Файлові операції', () => {
  test('вивантаження файлу на сервер', async ({ uploadPage }) => {
    await uploadPage.upload(
      path.join(import.meta.dirname, 'files', 'upload-sample.txt'),
    );

    await expect(uploadPage.heading).toBeVisible();
    await expect(uploadPage.uploadedFiles).toHaveText('upload-sample.txt');
  });

  test('завантаження файлу зі сторінки', async ({ downloadPage }) => {
    const { fileName, download } = await downloadPage.downloadFirst();

    expect(fileName).not.toBe('');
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
