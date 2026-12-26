import { expect, test } from '@playwright/test';
import { site } from '../../src/lib/site';

test('the exported foundation serves its page, styles and local image', async ({
  page,
  request,
}) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('response', (response) => {
    if (response.url().startsWith('http://127.0.0.1:4173') && response.status() >= 400) {
      errors.push(`${response.status()} ${response.url()}`);
    }
  });

  const response = await page.goto('/');
  expect(response.status()).toBe(200);
  await expect(page).toHaveTitle(site.title);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Berlin Jino');
  await expect(page.locator('html')).toHaveCSS('background-color', 'rgb(16, 16, 25)');
  await expect(page.getByRole('heading', { level: 1 })).toHaveCSS('font-size', '64px');
  await expect(page.getByRole('heading', { level: 1 })).toHaveCSS('line-height', '72px');

  const portrait = await request.get('/images/berlin-jino.webp');
  expect(portrait.status()).toBe(200);
  expect(portrait.headers()['content-type']).toContain('image/webp');
  const image = await portrait.body();
  expect(image.subarray(0, 4).toString()).toBe('RIFF');
  expect(image.subarray(8, 12).toString()).toBe('WEBP');

  const missingAsset = await request.get('/images/does-not-exist.webp');
  expect(missingAsset.status()).toBe(404);
  expect(errors).toEqual([]);
});
