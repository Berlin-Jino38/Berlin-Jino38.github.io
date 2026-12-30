import { expect, test } from '@playwright/test';
import { navigation } from '../../src/data/navigation';

test('section navigation works at every approved width and around breakpoints', async ({
  page,
}) => {
  test.setTimeout(90_000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [320, 375, 390, 767, 768, 769, 1023, 1024, 1025, 1440, 1920]) {
    await page.setViewportSize({ width, height: width < 768 ? 844 : 1000 });
    await page.goto('/');
    await expect(page.locator('#top')).toHaveAttribute('data-active-section', 'home');
    for (const item of navigation) {
      if (width < 768) await page.locator('.menu-toggle').click();
      const menu = page.locator(width < 768 ? '#mobile-navigation' : '.desktop-navigation');
      await menu.locator(`a[href="${item.href}"]`).click();
      await expect(page.locator(item.href)).toBeFocused();
      await expect(page.locator('.desktop-navigation a[aria-current]')).toHaveAttribute(
        'href',
        item.href,
      );
      await expect(page).toHaveURL('http://127.0.0.1:4173/');
      if (width < 768) await expect(menu).toBeHidden();
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
    ).toBeLessThanOrEqual(1);
  }
});

test('keyboard traversal keeps focus visible, reaches all controls and supports Space and Shift+Tab', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    await expect(page.locator('#top')).toHaveAttribute('data-active-section', 'home');
    const expected = await page
      .locator('a, button')
      .evaluateAll(
        (elements) =>
          elements.filter(
            (element) =>
              element.checkVisibility() &&
              !element.matches(':disabled') &&
              !element.closest('[inert]'),
          ).length,
      );
    const visited = new Set();
    for (let index = 0; index < expected; index++) {
      await page.keyboard.press('Tab');
      const readFocus = () =>
        page.evaluate(() => {
          const element = document.activeElement;
          const rect = element.getBoundingClientRect();
          const visibleTop = Math.max(0, rect.top);
          const visibleBottom = Math.min(innerHeight, rect.bottom);
          const x = Math.max(1, Math.min(innerWidth - 1, rect.left + rect.width / 2));
          const ys = [visibleTop + 1, (visibleTop + visibleBottom) / 2, visibleBottom - 1];
          return {
            index: [...document.querySelectorAll('a, button')].indexOf(element),
            name: element.getAttribute('aria-label') || element.textContent.trim(),
            outline: getComputedStyle(element).outlineStyle,
            unobscured:
              visibleBottom > visibleTop &&
              ys.some((y) => element.contains(document.elementFromPoint(x, y))),
            hidden: Boolean(element.closest('[inert], [hidden]')),
          };
        });
      const focus = await readFocus();
      expect(focus.index, focus.name).toBeGreaterThanOrEqual(0);
      expect(focus.hidden, focus.name).toBe(false);
      expect(focus.outline, focus.name).toBe('solid');
      // WebKit can finish native keyboard scrolling after the Tab command returns.
      await expect.poll(readFocus, { message: focus.name }).toMatchObject({
        index: focus.index,
        hidden: false,
        outline: 'solid',
        unobscured: true,
      });
      visited.add(focus.index);
    }
    expect(visited.size).toBe(expected);
    await page.keyboard.press('Shift+Tab');
    await expect(page.locator(':focus')).toHaveCSS('outline-style', 'solid');
    if (width < 768) {
      await page.locator('.menu-toggle').focus();
      await page.keyboard.press('Space');
      await expect(page.locator('#mobile-navigation')).toBeVisible();
      await page.keyboard.press('Tab');
      await expect(page.locator('#mobile-navigation a').first()).toBeFocused();
      await page.keyboard.press('Shift+Tab');
      await expect(page.locator('.menu-toggle')).toBeFocused();
      await page.keyboard.press('Escape');
      await expect(page.locator('#mobile-navigation')).toBeHidden();
    }
  }
});
