import fs from 'node:fs';
import path from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

function discoverBuiltRoutes(): string[] {
  const distDir = path.join(process.cwd(), 'dist');
  const routes: string[] = [];

  function walk(dir: string) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.name === 'index.html') {
        const relDir = path.relative(distDir, dir);
        routes.push(relDir === '' ? '/' : `/${relDir.split(path.sep).join('/')}/`);
      } else if (entry.name === '404.html' && dir === distDir) {
        routes.push('/404.html');
      }
    }
  }

  walk(distDir);
  return routes.sort();
}

const ROUTES = discoverBuiltRoutes();

const DARK_MODE_ROUTES = [
  '/',
  '/cases/patient-information-ai-editorial/',
  '/cases/ai-readable-brand-system/',
  '/how-i-build-with-ai/',
  '/about/',
  '/system/',
];

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
];

for (const route of ROUTES) {
  for (const vp of VIEWPORTS) {
    test(`WCAG 2.2 AA & layout audit (light): ${route} (${vp.name})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: 'light' });
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(route, { waitUntil: 'networkidle' });

      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('a.skip-link')).toHaveAttribute('href', '#main-content');

      const metrics = await page.evaluate((isMobile) => {
        const bodyFontPx = parseFloat(getComputedStyle(document.body).fontSize);
        const overflow = document.documentElement.scrollWidth > document.documentElement.clientWidth;
        const smallTargets: string[] = [];
        if (isMobile) {
          for (const el of document.querySelectorAll('.site-nav a, .contact-links a, .footer-links a, .tap-link')) {
            const rect = el.getBoundingClientRect();
            if (rect.height < 44) {
              smallTargets.push(`${el.textContent?.trim() || 'link'}: ${Math.round(rect.height)}px`);
            }
          }
        }
        return { bodyFontPx, overflow, smallTargets };
      }, vp.name === 'mobile');
      expect(metrics.bodyFontPx).toBeGreaterThanOrEqual(16);
      expect(metrics.overflow, `Horizontal overflow detected on ${route} (${vp.name})`).toBe(false);
      expect(metrics.smallTargets, `Tap targets under 44px on ${route} (${vp.name})`).toEqual([]);

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();

      expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
    });
  }
}

for (const route of DARK_MODE_ROUTES) {
  for (const vp of VIEWPORTS) {
    test(`WCAG 2.2 AA & layout audit (dark): ${route} (${vp.name})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: 'dark' });
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(route, { waitUntil: 'networkidle' });

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      expect(overflow, `Horizontal overflow detected in dark mode on ${route} (${vp.name})`).toBe(false);

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();

      expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
    });
  }
}
