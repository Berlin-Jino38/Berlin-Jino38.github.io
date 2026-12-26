import { expect, test } from '@playwright/test';
import sharp from 'sharp';
import { profile } from '../../src/data/profile';
import { navigation } from '../../src/data/navigation';
import { professionalProjects } from '../../src/data/projects';
import { skills } from '../../src/data/skills';
import { site } from '../../src/lib/site';
import {
  createMetadata,
  createStructuredData,
  createRobots,
  createSitemapEntries,
  productionOrigin,
  serializeStructuredData,
} from '../../src/lib/seo';

async function ready(page, path = '/') {
  await page.goto(path);
  await expect(page.locator('#top')).toHaveAttribute('data-active-section', /.+/);
  await page.evaluate(() => document.fonts.ready);
}

async function scrollToSection(page, id) {
  await page.evaluate((id) => {
    const section = document.getElementById(id);
    const header = document.querySelector('.site-header').getBoundingClientRect().height;
    window.scrollTo({
      top: window.scrollY + section.getBoundingClientRect().top - header - 24 + 16,
      behavior: 'instant',
    });
  }, id);
}

async function expectActive(page, href) {
  for (const selector of ['.desktop-navigation', '#mobile-navigation']) {
    const active = page.locator(`${selector} a[aria-current="location"]`);
    await expect(active).toHaveCount(1);
    await expect(active).toHaveAttribute('href', href);
    if (await active.isVisible()) await expect(active).toHaveCSS('color', 'rgb(167, 139, 250)');
  }
}

test('displayed identity and owner-corrected project information', async ({ page }) => {
  await ready(page);
  await expect(page.locator('.brand')).toHaveCount(2);
  for (const brand of await page.locator('.brand').all())
    await expect(brand).toHaveText('Berlin Jino');
  await expect(page.locator('.brand span')).toHaveCount(0);
  await expect(page.locator('body')).not.toContainText('Berlin Jino.');
  const orange = page.getByRole('article', { name: 'Orange Insurance', exact: true });
  await expect(orange.getByRole('link')).toHaveAttribute('href', 'https://orangecareplus.com/');
  await expect(page.locator('a[href*="orangecareweb.com"], a[href*="nearshopz.com"]')).toHaveCount(
    0,
  );
  await expect(
    page.getByRole('article', { name: 'NearShop', exact: true }).getByRole('link'),
  ).toHaveCount(0);
  await expect(
    page
      .getByRole('article', { name: 'Avina Naturale', exact: true })
      .getByText('Business Website', { exact: true }),
  ).toBeVisible();
  await expect(
    page
      .getByRole('article', { name: 'FOCP Zakat', exact: true })
      .getByText('Donation Website', { exact: true }),
  ).toBeVisible();
  expect(professionalProjects.find((project) => project.id === 'nearshop').website.visibility).toBe(
    'removed-by-owner',
  );
});

test('scroll spy tracks first, intermediate, featured and last sections without boundary flicker', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await ready(page);
  await expectActive(page, '#home');
  for (const id of [
    'about',
    'experience',
    'projects',
    'independent-project',
    'skills',
    'contact',
  ]) {
    await scrollToSection(page, id);
    await expectActive(page, id === 'independent-project' ? '#projects' : `#${id}`);
  }
  await page.evaluate(() =>
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }),
  );
  await expectActive(page, '#contact');
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await expectActive(page, '#home');
  await scrollToSection(page, 'about');
  await expectActive(page, '#about');
  const samples = await page.evaluate(async () => {
    const section = document.getElementById('about');
    const line = document.querySelector('.site-header').getBoundingClientRect().height + 24;
    const boundary = window.scrollY + section.getBoundingClientRect().top - line;
    const observed = [];
    for (const offset of [-2, 2, -1, 1, -2, 3]) {
      window.scrollTo({ top: boundary + offset, behavior: 'instant' });
      await new Promise(requestAnimationFrame);
      await new Promise(requestAnimationFrame);
      observed.push(
        document.querySelector('.desktop-navigation [aria-current]')?.getAttribute('href'),
      );
    }
    return observed;
  });
  expect(new Set(samples)).toEqual(new Set(['#about']));
  await expect(page).toHaveURL('http://127.0.0.1:4173/');
});

test('mobile active state survives opening and clean section selection', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await ready(page);
  await scrollToSection(page, 'skills');
  await expectActive(page, '#skills');
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  const menu = page.getByRole('navigation', { name: 'Mobile navigation', exact: true });
  await expect(menu.getByRole('link', { name: 'Skills', exact: true })).toHaveAttribute(
    'aria-current',
    'location',
  );
  await menu.getByRole('link', { name: 'About', exact: true }).click();
  await expect(menu).toBeHidden();
  await expectActive(page, '#about');
  await expect(page.locator('#about')).toBeFocused();
  await expect(page).toHaveURL('http://127.0.0.1:4173/');
});

test('internal links keep path, query and history clean while preserving fallback hrefs', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await ready(page, '/?review=1');
  const originalLength = await page.evaluate(() => history.length);
  const url = 'http://127.0.0.1:4173/?review=1';
  for (const item of navigation) {
    const link = page
      .getByRole('navigation', { name: 'Primary navigation', exact: true })
      .getByRole('link', { name: item.label, exact: true });
    await expect(link).toHaveAttribute('href', item.href);
    await link.click();
    await expect(page).toHaveURL(url);
    await expect(page.locator(item.href)).toBeFocused();
  }
  await page
    .getByRole('navigation', { name: 'Footer navigation', exact: true })
    .getByRole('link', { name: 'About', exact: true })
    .click();
  await expect(page).toHaveURL(url);
  await page.getByRole('link', { name: 'Explore My Work', exact: true }).click();
  await expect(page.locator('#projects')).toBeFocused();
  await page.getByRole('link', { name: 'Back to Top', exact: true }).click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(page).toHaveURL(url);
  expect(await page.evaluate(() => history.length)).toBe(originalLength);
});

test('favicon, Apple icons, sharing image and URL-independent metadata are exported locally', async ({
  page,
  request,
}) => {
  await ready(page);
  await expect(page).toHaveTitle(site.title);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    site.description,
  );
  await expect(page.locator('meta[name="keywords"]')).toHaveAttribute(
    'content',
    site.keywords.join(','),
  );
  await expect(page.locator('meta[name="author"]')).toHaveAttribute('content', profile.name);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /index.*follow/);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', site.title);
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute(
    'content',
    site.description,
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    site.socialImage.path,
  );
  await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute('content', '1200');
  await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute('content', '630');
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    'content',
    'summary_large_image',
  );
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
    'content',
    site.socialImage.path,
  );
  await expect(page.locator('link[rel="canonical"], meta[property="og:url"]')).toHaveCount(0);
  const seoMarkup = await page.locator('head').innerHTML();
  expect(seoMarkup).not.toMatch(
    /localhost|127\.0\.0\.1|https:\/\/berlin-jino38\.github\.io|https:\/\/example\./,
  );
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute(
    'href',
    '/icons/apple-touch-icon.png',
  );
  for (const size of [16, 32, 48, 180, 192, 512]) {
    const path = size === 180 ? '/icons/apple-touch-icon.png' : `/icons/bj-${size}.png`;
    const image = await request.get(path);
    expect(image.status()).toBe(200);
    const metadata = await sharp(await image.body()).metadata();
    expect(metadata.width).toBe(size);
    expect(metadata.height).toBe(size);
  }
  const icon = await request.get('/favicon.ico');
  expect(icon.status()).toBe(200);
  const bytes = await icon.body();
  expect(bytes.readUInt16LE(0)).toBe(0);
  expect(bytes.readUInt16LE(2)).toBe(1);
  expect(bytes.readUInt16LE(4)).toBe(3);
  const social = await request.get(site.socialImage.path);
  expect(social.status()).toBe(200);
  const socialMetadata = await sharp(await social.body()).metadata();
  expect([socialMetadata.width, socialMetadata.height]).toEqual([1200, 630]);
  const robots = await request.get('/robots.txt');
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain('User-Agent: *');
  expect(await robots.text()).not.toMatch(/sitemap:|localhost|github\.io/i);
  expect((await request.get('/sitemap.xml')).status()).toBe(404);
});

test('JSON-LD is valid, accurate and free of unconfigured production URLs', async ({ page }) => {
  await ready(page);
  const data = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
  expect(data['@context']).toBe('https://schema.org');
  const profilePage = data['@graph'].find((node) => node['@type'] === 'ProfilePage');
  const website = data['@graph'].find((node) => node['@type'] === 'WebSite');
  const person = profilePage.mainEntity;
  expect(person['@type']).toBe('Person');
  expect(person.name).toBe(profile.name);
  expect(person.jobTitle).toBe(profile.role);
  expect(person.knowsAbout).toEqual(skills.flatMap((group) => group.items));
  expect(person.sameAs).toEqual(
    profile.socialLinks.filter((link) => link.id !== 'email').map((link) => link.href),
  );
  expect(website.name).toBe(profile.name);
  expect(website.inLanguage).toBe('en');
  expect(JSON.stringify(data)).not.toMatch(
    /telephone|birthDate|aggregateRating|localhost|127\.0\.0\.1|berlin-jino38\.github\.io/,
  );
  expect(person.url).toBeUndefined();
  expect(profilePage.url).toBeUndefined();
  expect(website.url).toBeUndefined();
  expect(site.productionUrl).toBeNull();
  expect(createMetadata().metadataBase).toBeUndefined();
  expect(createMetadata().alternates).toBeUndefined();
  expect(createRobots().sitemap).toBeUndefined();
  expect(createSitemapEntries()).toEqual([]);
  const approvedDeploymentFixture = 'https://berlin-jino38.github.io/';
  expect(createSitemapEntries(approvedDeploymentFixture)[0].url).toBe(approvedDeploymentFixture);
  expect(createMetadata(approvedDeploymentFixture).openGraph.images[0].url).toBe(
    `${approvedDeploymentFixture}images/berlin-jino-social.png`,
  );
  expect(createStructuredData(approvedDeploymentFixture)['@graph'][0].mainEntity.url).toBe(
    approvedDeploymentFixture,
  );
  expect(() => productionOrigin('http://localhost:3000/')).toThrow();
  expect(() => productionOrigin('https://example.com/')).toThrow();
  const safe = serializeStructuredData({ value: '</script>' });
  expect(safe).not.toContain('<');
  expect(JSON.parse(safe).value).toBe('</script>');
});

test('scroll reveals run once with restrained card staggering and stable layout', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await ready(page);
  const card = page.getByRole('article', { name: '4Labs Technologies', exact: true });
  await card.scrollIntoViewIfNeeded();
  await expect(card).toHaveAttribute('data-reveal', 'revealed');
  await expect(card).toHaveAttribute('data-reveal-count', '1');
  await expect(card).toHaveCSS('animation-duration', '0.36s');
  const before = await card.evaluate(async (element) => {
    await Promise.all(element.getAnimations().map((animation) => animation.finished));
    return {
      start: element.getAnimations()[0].startTime,
      height: element.offsetHeight,
      top: element.offsetTop,
      delay: element.style.getPropertyValue('--reveal-delay'),
    };
  });
  expect(before.delay).toBe('0ms');
  expect(
    await page
      .getByRole('article', { name: 'NearShop', exact: true })
      .evaluate((element) => element.style.getPropertyValue('--reveal-delay')),
  ).toBe('60ms');
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await card.scrollIntoViewIfNeeded();
  const after = await card.evaluate((element) => ({
    start: element.getAnimations()[0].startTime,
    height: element.offsetHeight,
    top: element.offsetTop,
  }));
  expect(after).toEqual({ start: before.start, height: before.height, top: before.top });
  await expect(card).toHaveAttribute('data-reveal-count', '1');
});

test('reduced motion keeps all content visible and disables reveal/menu animation', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await ready(page);
  const card = page.locator('.project-card').first();
  await expect(card).toHaveAttribute('data-reveal-count', '0');
  await expect(card).toHaveCSS('opacity', '1');
  await expect(card).toHaveCSS('animation-name', 'none');
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await expect(page.locator('#mobile-navigation')).toHaveCSS('animation-name', 'none');
  await page.keyboard.press('Escape');
  await expect(page.locator('#mobile-navigation')).toBeHidden();
});

test('mobile menu opening and closing transition retains immediate accessibility state', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await ready(page);
  await page.locator('#mobile-navigation').evaluate((element) => {
    window.menuAnimationNames = [];
    element.addEventListener('animationstart', (event) =>
      window.menuAnimationNames.push(event.animationName),
    );
  });
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await expect(page.locator('.menu-toggle')).toHaveAttribute('aria-expanded', 'true');
  await expect.poll(() => page.evaluate(() => window.menuAnimationNames)).toContain('menu-open');
  await page.keyboard.press('Escape');
  await expect(page.locator('.menu-toggle')).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#mobile-navigation')).toHaveAttribute('inert', '');
  await expect.poll(() => page.evaluate(() => window.menuAnimationNames)).toContain('menu-close');
  await expect(page.locator('#mobile-navigation')).toHaveAttribute('hidden', '');
});
