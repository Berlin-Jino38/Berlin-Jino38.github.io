import { expect, test } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { profile } from '../../src/data/profile';
import { professionalProjects, independentProject } from '../../src/data/projects';
import { experience } from '../../src/data/experience';
import { skills } from '../../src/data/skills';
import { navigation } from '../../src/data/navigation';

async function ready(page) {
  await page.goto('/');
  await expect(page.locator('#top')).toHaveAttribute('data-active-section', /.+/);
  await page.evaluate(async () => {
    for (const image of document.images) image.loading = 'eager';
    await document.fonts.ready;
    await Promise.all(Array.from(document.images, (image) => image.decode()));
  });
}

async function completeContent(page) {
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(profile.name);
  for (const text of profile.about.paragraphs)
    await expect(page.locator('#about').getByText(text, { exact: true })).toBeVisible();
  for (const text of experience.responsibilities)
    await expect(page.locator('#experience').getByText(text, { exact: true })).toBeVisible();
  for (const project of professionalProjects) {
    const card = page.getByRole('article', { name: project.name, exact: true });
    await expect(card).toBeVisible();
    await expect(card.getByText(project.description, { exact: true })).toBeVisible();
    for (const group of project.contributionGroups)
      for (const text of group.items)
        await expect(card.getByText(text, { exact: true })).toBeVisible();
  }
  for (const text of independentProject.contributions)
    await expect(
      page.locator('#independent-project').getByText(text, { exact: true }),
    ).toBeVisible();
  for (const group of skills) {
    await expect(
      page.locator('#skills').getByRole('heading', { name: group.title, exact: true }),
    ).toBeVisible();
    for (const label of group.items)
      await expect(page.locator('#skills').getByText(label, { exact: true })).toBeVisible();
  }
  const phone = page.locator('#contact a[href^="tel:"]');
  await expect(phone).toBeVisible();
  await expect(phone).toHaveText(profile.phone.display);
  await expect(phone).toHaveAttribute('href', profile.phone.href);
  await expect(phone).toHaveAccessibleName(`Call ${profile.name} at ${profile.phone.display}`);
  expect((await phone.boundingBox()).height).toBeGreaterThanOrEqual(44);
}

test('sections, anchors, project ownership, public links and resume actions', async ({ page }) => {
  await ready(page);
  await completeContent(page);
  await expect(page.getByText(experience.description, { exact: true })).toHaveCount(1);
  await expect(page.getByText(independentProject.description, { exact: true })).toHaveCount(1);
  expect(
    await page
      .locator('main > section')
      .evaluateAll((sections) => sections.map((section) => section.id)),
  ).toEqual([
    'home',
    'about',
    'experience',
    'projects',
    'independent-project',
    'skills',
    'contact',
  ]);
  expect(
    await page
      .locator('[id]')
      .evaluateAll((elements) =>
        elements.map((element) => element.id).filter((id, index, all) => all.indexOf(id) !== index),
      ),
  ).toEqual([]);
  for (const href of await page
    .locator('a[href^="#"]')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href'))))
    await expect(page.locator(href)).toHaveCount(1);
  for (const project of professionalProjects) {
    const card = page.getByRole('article', { name: project.name, exact: true });
    const link = card.getByRole('link');
    if (project.website?.showAction) {
      await expect(link).toHaveAttribute('href', project.website.url);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      await expect(link).toHaveAccessibleName(`Visit Website — ${project.name}`);
    } else await expect(link).toHaveCount(0);
  }
  expect(professionalProjects.find((project) => project.id === 'nearshop').website.url).toBe(
    'https://nearshopz.com/',
  );
  expect(
    professionalProjects.find((project) => project.id === 'orange-insurance').website.url,
  ).toBe('https://orangecareplus.com/');
  await expect(page.getByRole('article', { name: 'Manpower', exact: true })).not.toContainText(
    'GraphQL',
  );
  await expect(page.getByRole('article', { name: 'Orange Insurance', exact: true })).toContainText(
    'Independently developed the complete CMS administration portal',
  );
  await expect(page.getByRole('link', { name: 'Visit Live Website', exact: true })).toHaveAttribute(
    'href',
    independentProject.url,
  );
  expect(await page.locator('#independent-project a').count()).toBe(1);
  await expect(page.locator('#independent-project')).not.toContainText(
    /Hostinger|Cloudflare|private repository|family/i,
  );
  await expect(page.getByRole('link', { name: 'Download Resume', exact: true })).toHaveCount(3);
  for (const link of await page.getByRole('link', { name: 'Download Resume', exact: true }).all())
    await expect(link).toHaveAttribute('href', profile.resume.href);
  await expect(page.locator('a[href*="placeholder"], form')).toHaveCount(0);
  const phone = page.locator('a[href^="tel:"]');
  await expect(phone).toHaveCount(1);
  expect(profile.phone.href).toMatch(/^tel:\+91\d{10}$/);
  expect(profile.phone.display.replace(/\s/g, '')).toBe(profile.phone.href.slice(4));
  await phone.evaluate((element) => {
    element.addEventListener('click', (event) => {
      element.dataset.activation = event.defaultPrevented ? 'blocked' : 'native';
      event.preventDefault(); // Observe native activation without launching an external dialer.
    });
  });
  await phone.click();
  await expect(phone).toHaveAttribute('data-activation', 'native');
  await phone.evaluate((element) => delete element.dataset.activation);
  await phone.press('Tab');
  await page.keyboard.press('Shift+Tab');
  await expect(phone).toBeFocused();
  await expect(phone).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Enter');
  await expect(phone).toHaveAttribute('data-activation', 'native');
  await expect(page.getByText('Senior Software Developer', { exact: true })).toHaveCount(0);
  for (const link of profile.socialLinks)
    await expect(page.locator('#contact').locator(`a[href="${link.href}"]`)).toBeVisible();
  await expect(page.locator('#skills')).not.toContainText(
    /TypeScript|Tailwind|artificial intelligence|\d+%/i,
  );
});

test('desktop section navigation, work action and back to top', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await ready(page);
  await page.getByRole('link', { name: 'Explore My Work', exact: true }).click();
  await expect(page).toHaveURL('http://127.0.0.1:4173/');
  await expect(page.locator('#projects')).toBeFocused();
  for (const item of navigation) {
    await page
      .getByRole('navigation', { name: 'Primary navigation', exact: true })
      .getByRole('link', { name: item.label, exact: true })
      .click();
    await expect(page).toHaveURL('http://127.0.0.1:4173/');
    await expect(page.locator(item.href)).toBeFocused();
    const top = await page
      .locator(item.href)
      .evaluate((element) => element.getBoundingClientRect().top);
    const headerBottom = await page
      .locator('.site-header')
      .evaluate((element) => element.getBoundingClientRect().bottom);
    expect(top).toBeGreaterThanOrEqual(headerBottom - 1);
  }
  await page.getByRole('link', { name: 'Back to Top', exact: true }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test('mobile disclosure supports keyboard, selection, Escape and resizing', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await ready(page);
  const toggle = page.getByRole('button', { name: 'Open navigation menu', exact: true });
  const menu = page.getByRole('navigation', { name: 'Mobile navigation', exact: true });
  await expect(menu).toBeHidden();
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(menu).toBeVisible();
  await expect(page.locator('.menu-toggle')).toHaveAttribute('aria-expanded', 'true');
  await menu.getByRole('link', { name: 'About', exact: true }).focus();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(toggle).toBeFocused();
  await toggle.click();
  await menu.getByRole('link', { name: 'Skills', exact: true }).click();
  await expect(menu).toBeHidden();
  await expect(page).toHaveURL('http://127.0.0.1:4173/');
  await expect(page.locator('#skills')).toBeFocused();
  await toggle.click();
  await page.setViewportSize({ width: 768, height: 1024 });
  await expect(page.locator('.menu-toggle')).toBeHidden();
  await expect(
    page.getByRole('navigation', { name: 'Primary navigation', exact: true }),
  ).toBeVisible();
  // CSS visibility can update before the media-query listener closes the disclosure.
  await expect(page.locator('.menu-toggle')).toHaveAttribute('aria-expanded', 'false');
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  // The visible area below the disclosure is an actual outside-click target.
  await page.mouse.click(8, page.viewportSize().height - 16);
  await expect(menu).toBeHidden();
});

test('skip link, visible focus and reduced motion', async ({ page }) => {
  await ready(page);
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content', exact: true });
  await expect(skip).toBeFocused();
  await expect(skip).toHaveCSS('outline-style', 'solid');
  await expect(skip).toHaveCSS('outline-width', '2px');
  await page.keyboard.press('Enter');
  await expect(page.locator('#main-content')).toBeFocused();
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'smooth');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
});

test('fonts, image proportions, all local assets and browser errors', async ({ page }) => {
  const errors = [];
  const external = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('requestfailed', (request) => errors.push(request.url()));
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
  });
  page.on('request', (request) => {
    if (!request.url().startsWith('http://127.0.0.1:4173/') && !request.url().startsWith('data:'))
      external.push(request.url());
  });
  await ready(page);
  const image = page.getByRole('img', { name: profile.portrait.alt, exact: true });
  const metrics = await image.evaluate((element) => ({
    width: element.naturalWidth,
    height: element.naturalHeight,
    ratio: element.getBoundingClientRect().width / element.getBoundingClientRect().height,
  }));
  // srcset natural dimensions are density-corrected by the browser.
  expect(metrics.width / metrics.height).toBeCloseTo(1091 / 1154, 2);
  expect(metrics.ratio).toBeCloseTo(1091 / 1154, 3);
  expect(
    await page.evaluate(
      () => [...document.fonts].filter((font) => font.status === 'loaded').length,
    ),
  ).toBeGreaterThanOrEqual(3);
  expect(external).toEqual([]);
  expect(errors).toEqual([]);
});

test('approved content and native navigation are present without JavaScript', async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4173/');
  await completeContent(page);
  await page.getByRole('link', { name: 'Explore My Work', exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
  await context.close();
});

for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
  test(`complete responsive layout and screenshot at ${width}px`, async ({ page }) => {
    const height = { 320: 812, 375: 812, 390: 844, 768: 1024, 1024: 768, 1440: 1000, 1920: 1080 }[
      width
    ];
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await ready(page);
    await completeContent(page);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      ),
    ).toBeLessThanOrEqual(1);
    const outside = await page
      .locator('a, button, h1, h2, h3, p, article, img, .technology-badge')
      .evaluateAll((elements) =>
        elements
          .filter((element) => {
            const rect = element.getBoundingClientRect();
            return (
              rect.width > 1 && rect.height > 1 && (rect.left < -1 || rect.right > innerWidth + 1)
            );
          })
          .map((element) => element.textContent?.trim().slice(0, 80) || element.tagName),
      );
    expect(outside).toEqual([]);
    const overlaps = await page.locator('.project-card').evaluateAll((cards) => {
      const boxes = cards.map((card) => card.getBoundingClientRect());
      return boxes.some((box, index) =>
        boxes
          .slice(index + 1)
          .some(
            (other) =>
              Math.min(box.right, other.right) - Math.max(box.left, other.left) > 1 &&
              Math.min(box.bottom, other.bottom) - Math.max(box.top, other.top) > 1,
          ),
      );
    });
    expect(overlaps).toBe(false);
    await mkdir('.cache/phase3/screenshots', { recursive: true });
    await page.screenshot({
      path: `.cache/phase3/screenshots/portfolio-${width}.png`,
      fullPage: true,
      animations: 'disabled',
    });
    if ([390, 768, 1440].includes(width))
      await page.screenshot({
        path: `.cache/phase3/screenshots/portfolio-${width}-top.png`,
        animations: 'disabled',
      });
  });
}
