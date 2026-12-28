import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const ROUTES = [
  '/',
  '/cases/patient-information-ai-editorial/',
  '/cases/ai-readable-brand-system/',
  '/how-i-build-with-ai/',
  '/system/',
];

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
];

for (const route of ROUTES) {
  for (const vp of VIEWPORTS) {
    test(`WCAG 2.2 AA & layout audit: ${route} (${vp.name})`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(route, { waitUntil: 'networkidle' });

      // Single H1 and skip-to-content link
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('a.skip-link')).toHaveAttribute('href', '#main-content');

      // Readable body font size (>= 16px) and zero horizontal overflow
      const metrics = await page.evaluate(() => {
        const bodyFontPx = parseFloat(getComputedStyle(document.body).fontSize);
        const overflow = document.documentElement.scrollWidth > document.documentElement.clientWidth;
        return { bodyFontPx, overflow };
      });
      expect(metrics.bodyFontPx).toBeGreaterThanOrEqual(16);
      expect(metrics.overflow, `Horizontal overflow detected on ${route} (${vp.name})`).toBe(false);

      // Axe WCAG 2.0 / 2.1 / 2.2 AA check
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();

      expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
    });
  }
}
