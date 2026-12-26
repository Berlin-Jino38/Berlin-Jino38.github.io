import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';
import { profile } from '../../src/data/profile';
import { site } from '../../src/lib/site';

test('initially painted hero never disappears while delayed JavaScript hydrates', async ({
  page,
}) => {
  await page.route('**/_next/static/chunks/*.js', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    await route.continue();
  });
  await page.addInitScript(() => {
    window.heroOpacities = [];
    const sample = () => {
      const element = document.querySelector('.hero-intro');
      if (element) window.heroOpacities.push(Number(getComputedStyle(element).opacity));
      window.heroFrame = requestAnimationFrame(sample);
    };
    requestAnimationFrame(sample);
  });
  await page.goto('/');
  await expect(page.locator('#top')).toHaveAttribute('data-active-section', 'home');
  await expect(page.locator('.hero-intro')).toHaveAttribute('data-reveal-count', '0');
  await expect.poll(() => page.evaluate(() => window.heroOpacities.length)).toBeGreaterThan(3);
  const samples = await page.evaluate(() => {
    cancelAnimationFrame(window.heroFrame);
    return window.heroOpacities;
  });
  expect(samples.length).toBeGreaterThan(1);
  expect(samples.every((opacity) => opacity === 1)).toBe(true);
});

for (const mode of ['absent', 'throws']) {
  test(`content stays visible when IntersectionObserver ${mode}`, async ({ page }) => {
    await page.addInitScript((mode) => {
      if (mode === 'absent') delete window.IntersectionObserver;
      else {
        const NativeObserver = window.IntersectionObserver;
        window.IntersectionObserver = class extends NativeObserver {
          constructor(callback, options) {
            if (options?.rootMargin === '0px 0px 80px 0px')
              throw new Error('Reveal observer unavailable');
            super(callback, options);
          }
        };
      }
    }, mode);
    await page.goto('/');
    await expect(page.locator('#top')).toHaveAttribute('data-active-section', 'home');
    expect(
      await page
        .locator('.project-card')
        .evaluateAll((cards) => cards.every((card) => getComputedStyle(card).opacity === '1')),
    ).toBe(true);
    await expect(page.locator('[data-reveal="pending"]')).toHaveCount(0);
  });
}

test('changing to reduced motion reveals pending content and cancels movement', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await expect(page.locator('[data-reveal="pending"]').first()).toBeAttached();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('[data-reveal="pending"]')).toHaveCount(0);
  await expect(page.locator('.project-card').first()).toHaveCSS('opacity', '1');
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
});

test('smooth navigation holds the selected active item and keeps URL and history clean', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/?review=phase4');
  await expect(page.locator('#top')).toHaveAttribute('data-active-section', 'home');
  const historyLength = await page.evaluate(() => history.length);
  await page.evaluate(() => {
    window.activeSamples = [];
    window.spyObserver = new MutationObserver(() =>
      window.activeSamples.push(
        document.querySelector('.desktop-navigation [aria-current]')?.getAttribute('href'),
      ),
    );
    window.spyObserver.observe(document.querySelector('.desktop-navigation'), {
      subtree: true,
      attributes: true,
      attributeFilter: ['aria-current'],
    });
  });
  await page.locator('.desktop-navigation a[href="#projects"]').click();
  await expect(page.locator('#projects')).toBeFocused();
  await expect
    .poll(() =>
      page
        .locator('#projects')
        .evaluate((element) =>
          Math.abs(
            element.getBoundingClientRect().top -
              document.querySelector('.site-header').getBoundingClientRect().height -
              24,
          ),
        ),
    )
    .toBeLessThan(2);
  const samples = await page.evaluate(() => {
    window.spyObserver.disconnect();
    return window.activeSamples;
  });
  expect(new Set(samples)).toEqual(new Set(['#projects']));
  await expect(page).toHaveURL('http://127.0.0.1:4173/?review=phase4');
  expect(await page.evaluate(() => history.length)).toBe(historyLength);
});

test('responsive portrait selects one preloaded local file and keeps its reserved ratio', async ({
  browser,
}) => {
  const variants = new Set();
  for (const deviceScaleFactor of [1, 2]) {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor,
    });
    const page = await context.newPage();
    const images = [];
    page.on('request', (request) => {
      if (/\/images\/berlin-jino-[\d]+\.webp$/.test(request.url())) images.push(request.url());
    });
    await page.goto('http://127.0.0.1:4173/');
    const image = page.locator('.hero-portrait img');
    await image.evaluate((element) => element.decode());
    const metrics = await image.evaluate((element) => ({
      src: element.currentSrc,
      width: element.naturalWidth,
      height: element.naturalHeight,
      layoutRatio: element.width / element.height,
    }));
    expect(images).toEqual([metrics.src]);
    variants.add(metrics.src);
    expect(metrics.layoutRatio).toBeCloseTo(1091 / 1154, 2);
    expect(metrics.src).not.toContain('/_next/image');
    await expect(image).toHaveAttribute('fetchpriority', 'high');
    await context.close();
  }
  expect(variants.size).toBe(2);
  for (const width of [320, 400, 640, 800, 1091]) {
    const file = await readFile(`public/images/berlin-jino-${width}.webp`);
    const metadata = await sharp(file).metadata();
    expect(metadata.width).toBe(width);
    expect(metadata.height).toBe(Math.round((width * 1154) / 1091));
    expect(file.length).toBeLessThan(65000);
  }
});

test('resume downloads exact approved bytes through all actions and without JavaScript', async ({
  page,
  request,
  browser,
}) => {
  const approved = await readFile('public/documents/Berlin-Jino-Resume.pdf');
  test.setTimeout(90_000);
  const response = await request.get(profile.resume.href);
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/pdf');
  expect((await response.body()).equals(approved)).toBe(true);
  expect(approved.subarray(0, 5).toString()).toBe('%PDF-');
  await page.goto('/');
  for (const link of await page.getByRole('link', { name: 'Download Resume', exact: true }).all()) {
    const promise = page.waitForEvent('download');
    await link.click();
    const download = await promise;
    expect(download.suggestedFilename()).toBe('Berlin-Jino-Resume.pdf');
    expect(await download.failure()).toBeNull();
    expect((await readFile(await download.path())).equals(approved)).toBe(true);
  }
  const context = await browser.newContext({ javaScriptEnabled: false });
  const native = await context.newPage();
  await native.goto('http://127.0.0.1:4173/');
  const promise = native.waitForEvent('download');
  await native.getByRole('link', { name: 'Download Resume', exact: true }).first().click();
  expect(await (await promise).failure()).toBeNull();
  await context.close();
});

test('production sharing metadata is present in exported HTML before hydration', async ({
  request,
}) => {
  const html = await (await request.get('/')).text();
  const head = html.slice(0, html.indexOf('</head>'));
  expect(head).toContain(`rel="canonical" href="${site.productionUrl}"`);
  expect(head).toContain(
    `property="og:image" content="${site.productionUrl}images/berlin-jino-social.png"`,
  );
  expect(head).toContain('property="og:image:type" content="image/png"');
  expect(head.match(/property="og:image"/g)).toHaveLength(1);
  expect(head.match(/name="twitter:image"/g)).toHaveLength(1);
  expect(head).not.toMatch(/localhost|127\.0\.0\.1|example\.com/);
});
