import assert from 'node:assert/strict';
import { chromium } from '@playwright/test';
import { preview } from 'vite';

const server = await preview({
  configFile: 'vite.web.config.ts',
  mode: 'web',
  preview: { host: '127.0.0.1', port: 0 },
});
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  const page = await browser.newPage();
  page.setDefaultTimeout(15000);
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('dialog', (dialog) => dialog.accept(dialog.defaultValue()));
  const url = server.resolvedUrls.local[0];
  console.log('Checking', url);
  await page.goto(url);
  await page.locator('#preview-host svg').waitFor();
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null);
  assert.equal(
    await page.evaluate(() => navigator.serviceWorker.controller.scriptURL),
    url + 'sw.js'
  );
  await page.context().setOffline(true);
  await page.reload();
  await page.locator('#preview-host svg').waitFor();
  const editor = page.locator('.cm-content').first();
  await editor.click();
  await page.keyboard.press('Control+a');
  await page.keyboard.insertText('digraph { Offline -> Ready }');
  await page.locator('#preview-host svg text').filter({ hasText: 'Ready' }).waitFor();
  for (const format of ['svg', 'png', 'pdf']) {
    await page.click('[data-action="export-menu"]');
    const pending = page.waitForEvent('download');
    await page.click('[data-export="' + format + '"]');
    if (format === 'pdf') await page.getByRole('button', { name: 'Export', exact: true }).click();
    const file = await pending;
    assert.ok(file.suggestedFilename().endsWith('.' + format));
    assert.equal(await file.failure(), null);
  }
  await page.setViewportSize({ width: 375, height: 750 });
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  assert.deepEqual(errors, []);
  console.log('Offline render, downloads and mobile layout passed');
} finally {
  await browser?.close();
  await server.close();
}
