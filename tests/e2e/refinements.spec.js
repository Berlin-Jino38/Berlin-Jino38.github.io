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

test('displayed identity and anonymized professional project information', async ({ page }) => {
  await ready(page);
  await expect(page.locator('.brand')).toHaveCount(2);
  for (const brand of await page.locator('.brand').all())
    await expect(brand).toHaveText('Berlin Jino');
  await expect(page.locator('.brand span')).toHaveCount(0);
  await expect(page.locator('body')).not.toContainText('Berlin Jino.');
  expect(professionalProjects.map((project) => project.name)).toEqual([
    'Corporate Website',
    'E-commerce Platform',
    'Insurance Platform',
    'Workforce Management Platform',
    'Business Website',
    'Donation Platform',
  ]);
  expect(professionalProjects.map((project) => project.category)).toEqual([
    'INFORMATION TECHNOLOGY',
    'RETAIL & E-COMMERCE',
    'INSURANCE SERVICES',
    'STAFFING & WORKFORCE SERVICES',
    'CONSUMER GOODS',
    'NONPROFIT & CHARITY',
  ]);
  await expect(page.locator('#projects article')).toHaveCount(6);
  await expect(page.locator('#projects a')).toHaveCount(0);
  for (const project of professionalProjects) {
    expect(project.id).toBe(project.name.toLowerCase().replaceAll(' ', '-'));
    const card = page.getByRole('article', { name: project.name, exact: true });
    await expect(card.getByRole('heading', { name: project.name, exact: true })).toHaveAttribute(
      'id',
      `project-${project.id}`,
    );
    await expect(card.locator('.eyebrow')).toHaveText(project.category);
    await expect(card.locator('.project-role')).toHaveText(project.role);
    await expect(card.locator('.technology-badge')).toHaveText(project.technologies);
    expect(JSON.stringify(project)).not.toMatch(/https?:\/\//i);
  }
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

test('favicon, Apple icons, sharing image and production metadata are exported locally', async ({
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
    new URL(site.socialImage.path, site.productionUrl).href,
  );
  await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute('content', '1200');
  await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute('content', '630');
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    'content',
    'summary_large_image',
  );
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
    'content',
    new URL(site.socialImage.path, site.productionUrl).href,
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', site.productionUrl);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    'content',
    site.productionUrl,
  );
  const seoMarkup = await page.locator('head').innerHTML();
  expect(seoMarkup).not.toMatch(/localhost|127\.0\.0\.1|https:\/\/example\./);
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
  expect(social.headers()['content-type']).toContain('image/png');
  const socialMetadata = await sharp(await social.body()).metadata();
  expect([socialMetadata.width, socialMetadata.height]).toEqual([1200, 630]);
  const robots = await request.get('/robots.txt');
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain('User-Agent: *');
  expect(await robots.text()).toContain(`Sitemap: ${site.productionUrl}sitemap.xml`);
  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  expect(xml.match(/<loc>/g)).toHaveLength(1);
  expect(xml).toContain(`<loc>${site.productionUrl}</loc>`);
  expect(xml).not.toMatch(/localhost|127\.0\.0\.1|#|_not-found|404|documents/);
});

test('JSON-LD uses accurate profile data and the approved production origin', async ({ page }) => {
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
    /telephone|birthDate|aggregateRating|localhost|127\.0\.0\.1/,
  );
  expect(person.url).toBe(site.productionUrl);
  expect(profilePage.url).toBe(site.productionUrl);
  expect(website.url).toBe(site.productionUrl);
  expect(person.image).toBe(new URL(profile.portrait.src, site.productionUrl).href);
  expect(website.author['@id']).toBe(person['@id']);
  expect(createMetadata().metadataBase.href).toBe(site.productionUrl);
  expect(createMetadata().alternates.canonical).toBe(site.productionUrl);
  expect(createRobots().sitemap).toBe(`${site.productionUrl}sitemap.xml`);
  expect(createSitemapEntries()).toEqual([{ url: site.productionUrl, changeFrequency: 'monthly' }]);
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
  const card = page.getByRole('article', { name: 'Corporate Website', exact: true });
  await card.evaluate((element) => {
    window.revealStarts = 0;
    element.addEventListener('animationstart', (event) => {
      if (event.animationName === 'section-reveal') window.revealStarts++;
    });
  });
  const before = await card.evaluate((element) => ({
    height: element.offsetHeight,
    top: element.offsetTop,
  }));
  await card.scrollIntoViewIfNeeded();
  await expect(card).toHaveAttribute('data-reveal', 'revealed');
  await expect(card).toHaveAttribute('data-reveal-count', '1');
  await expect.poll(() => page.evaluate(() => window.revealStarts)).toBe(1);
  await expect(card).not.toHaveClass(/is-revealed/);
  await expect(card).toHaveCSS('opacity', '1');
  expect(await card.evaluate((element) => element.getAnimations().length)).toBe(0);
  expect(
    await page
      .getByRole('article', { name: 'E-commerce Platform', exact: true })
      .evaluate((element) => element.style.getPropertyValue('--reveal-delay')),
  ).toBe('60ms');
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await card.scrollIntoViewIfNeeded();
  const after = await card.evaluate((element) => ({
    height: element.offsetHeight,
    top: element.offsetTop,
  }));
  expect(after).toEqual(before);
  expect(await page.evaluate(() => window.revealStarts)).toBe(1);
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
    window.menuTransitions = [];
    element.addEventListener('transitionrun', (event) =>
      window.menuTransitions.push(event.propertyName),
    );
  });
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await expect(page.locator('.menu-toggle')).toHaveAttribute('aria-expanded', 'true');
  await expect.poll(() => page.evaluate(() => window.menuTransitions)).toContain('opacity');
  await expect(page.locator('#mobile-navigation')).toHaveCSS('opacity', '1');
  await page.keyboard.press('Escape');
  await expect(page.locator('.menu-toggle')).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#mobile-navigation')).toHaveAttribute('inert', '');
  await expect
    .poll(() => page.evaluate(() => window.menuTransitions.length))
    .toBeGreaterThanOrEqual(4);
  await expect(page.locator('#mobile-navigation')).toHaveAttribute('hidden', '');
});
