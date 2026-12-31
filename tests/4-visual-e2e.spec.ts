import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';

const SCREENSHOT_DIR = path.join(process.cwd(), 'review-screenshots');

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
      }
    }
  }

  walk(distDir);
  return routes.sort();
}

test.describe('Suite 4 — Functional & Visual Verification', () => {
  test('renders every built route without console errors or broken images', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => consoleErrors.push(err.message));

    const routes = discoverBuiltRoutes();
    expect(routes.length).toBeGreaterThanOrEqual(8);

    for (const route of routes) {
      const response = await page.goto(route, { waitUntil: 'networkidle' });
      expect(response?.status(), `Unexpected status on ${route}`).toBe(200);

      // Verify every rendered <img> loaded cleanly
      const brokenImages = await page.evaluate(() =>
        Array.from(document.querySelectorAll('img'))
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.getAttribute('src'))
      );
      expect(brokenImages, `Broken images on ${route}`).toEqual([]);
    }

    await page.goto('/404.html', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: /That page does not exist/i })).toBeVisible();

    expect(consoleErrors).toEqual([]);
  });

  test('primary navigation and case-to-case footer navigation work end-to-end', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    await expect(page.getByRole('heading', { name: /It helps to like a good mess/i })).toBeVisible();

    const nav = page.getByRole('navigation', { name: 'Primary' });
    await nav.getByRole('link', { name: 'About' }).click();
    await expect(page).toHaveURL(/\/about\/$/);
    await expect(page.getByRole('heading', { name: /About me/i })).toBeVisible();
    await expect(page.getByAltText(/Daylight portrait of Torfinn Almers/i)).toBeVisible();

    await nav.getByRole('link', { name: 'How I build with AI' }).click();
    await expect(page).toHaveURL(/\/how-i-build-with-ai\/$/);

    await page.goto('/cases/patient-information-ai-editorial/', { waitUntil: 'networkidle' });
    const caseNav = page.getByRole('navigation', { name: 'Case navigation' });
    await caseNav.getByRole('link', { name: /Next case:/i }).click();
    await expect(page).toHaveURL(/\/cases\/culture-and-patient-experience\/$/);
    await caseNav.getByRole('link', { name: /Next case:/i }).click();
    await expect(page).toHaveURL(/\/cases\/ai-readable-brand-system\/$/);
    await caseNav.getByRole('link', { name: /Next case:/i }).click();
    await expect(page).toHaveURL(/\/cases\/nordic-web-strategy-ia\/$/);
  });

  test('Case 01 SafetyGatesDiagram fused tablist works via click and arrow keys', async ({ page }) => {
    await page.goto('/cases/patient-information-ai-editorial/', { waitUntil: 'networkidle' });
    await expect(page.locator('astro-island').first()).not.toHaveAttribute('ssr', '');

    const tab01 = page.getByRole('tab', { name: /01.*Content integrity/i });
    const tab02 = page.getByRole('tab', { name: /02.*Closed status gate/i });
    const tab05 = page.getByRole('tab', { name: /05.*4,000\+ automated tests/i });

    await tab01.scrollIntoViewIfNeeded();
    await expect(tab01).toHaveAttribute('aria-selected', 'true');

    await tab05.click();
    await expect(tab05).toHaveAttribute('aria-selected', 'true');
    await expect(tab01).toHaveAttribute('aria-selected', 'false');
    await expect(page.getByText(/upload is blocked/i)).toBeVisible();

    await tab01.click();
    await tab01.focus();
    await page.keyboard.press('ArrowRight');
    await expect(tab02).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText(/status name the publishing tool does not recognize/i)).toBeVisible();
  });

  test('Case 02, 03, 04, and 05 interactive NDA-safe diagrams respond to click and keyboard', async ({ page }) => {
    // Case 02: BrandFanOutDiagram
    await page.goto('/cases/ai-readable-brand-system/', { waitUntil: 'networkidle' });
    await expect(page.locator('astro-island').first()).not.toHaveAttribute('ssr', '');
    const brandTab3 = page.getByRole('tab', { name: /03.*Plain-text AI index/i });
    await brandTab3.scrollIntoViewIfNeeded();
    await brandTab3.click();
    await expect(brandTab3).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText(/without having to read past menus/i)).toBeVisible();
    await expect(page.getByText(/Forbidden · Automated chat reply/i)).toBeVisible();

    // Case 03: NordicAlignmentMap
    await page.goto('/cases/nordic-web-strategy-ia/', { waitUntil: 'networkidle' });
    await expect(page.locator('astro-island').first()).not.toHaveAttribute('ssr', '');
    const stage04 = page.getByRole('tab', { name: /04.*Shared templates & forum/i });
    await stage04.scrollIntoViewIfNeeded();
    await stage04.click();
    await expect(stage04).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText(/adopted the shared templates/i)).toBeVisible();

    // Case 04: AptAdoptionLadder
    await page.goto('/cases/culture-and-patient-experience/', { waitUntil: 'networkidle' });
    await expect(page.locator('astro-island').first()).not.toHaveAttribute('ssr', '');
    const rung03 = page.getByRole('tab', { name: /03.*Word-of-mouth to HR/i });
    await rung03.scrollIntoViewIfNeeded();
    await rung03.click();
    await expect(rung03).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText(/Organic internal pull/i)).toBeVisible();

    // Case 05: AiHarnessVisuals
    await page.goto('/how-i-build-with-ai/', { waitUntil: 'networkidle' });
    await expect(page.locator('astro-island').first()).not.toHaveAttribute('ssr', '');
    const zone02 = page.getByRole('tab', { name: /02.*Named platform engineer/i });
    await zone02.scrollIntoViewIfNeeded();
    await zone02.click();
    await expect(zone02).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByText(/Silent access-control or security bugs/i)).toBeVisible();
  });

  test('captures desktop, mobile, and dark-mode review screenshots for visual judgment', async ({ page }) => {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

    const shots: Array<{ route: string; name: string; width: number; height: number; scheme: 'light' | 'dark' }> = [
      { route: '/', name: 'home-desktop.png', width: 1440, height: 900, scheme: 'light' },
      { route: '/', name: 'home-dark-desktop.png', width: 1440, height: 900, scheme: 'dark' },
      { route: '/', name: 'home-mobile.png', width: 390, height: 844, scheme: 'light' },
      { route: '/about/', name: 'about-desktop.png', width: 1440, height: 900, scheme: 'light' },
      { route: '/cases/patient-information-ai-editorial/', name: 'case01-desktop.png', width: 1440, height: 900, scheme: 'light' },
      { route: '/cases/culture-and-patient-experience/', name: 'case02-workshop-desktop.png', width: 1440, height: 900, scheme: 'light' },
      { route: '/cases/culture-and-patient-experience/', name: 'case02-workshop-mobile.png', width: 390, height: 844, scheme: 'light' },
      { route: '/cases/ai-readable-brand-system/', name: 'case03-brand-desktop.png', width: 1440, height: 900, scheme: 'light' },
      { route: '/cases/nordic-web-strategy-ia/', name: 'case04-web-desktop.png', width: 1440, height: 900, scheme: 'light' },
      { route: '/how-i-build-with-ai/', name: 'ai-desktop.png', width: 1440, height: 900, scheme: 'light' },
      { route: '/system/', name: 'system-desktop.png', width: 1440, height: 900, scheme: 'light' },
      { route: '/system/', name: 'system-dark-desktop.png', width: 1440, height: 900, scheme: 'dark' },
    ];

    for (const shot of shots) {
      await page.emulateMedia({ colorScheme: shot.scheme });
      await page.setViewportSize({ width: shot.width, height: shot.height });
      await page.goto(shot.route, { waitUntil: 'networkidle' });
      await page.evaluate(async () => {
        for (const img of Array.from(document.querySelectorAll('img'))) {
          img.scrollIntoView();
          await img.decode().catch(() => {});
        }
        window.scrollTo(0, 0);
      });
      const outPath = path.join(SCREENSHOT_DIR, shot.name);
      await page.screenshot({ path: outPath, fullPage: true });
      expect(fs.existsSync(outPath)).toBe(true);
    }
  });

  test('enforces live _headers CSP with zero violations and tolerates blocked analytics scripts', async ({
    page,
  }) => {
    const headersText = fs.readFileSync(path.join(process.cwd(), 'public', '_headers'), 'utf-8');
    const cspMatch = headersText.match(/Content-Security-Policy:\s*(.+)/);
    expect(cspMatch, 'Missing Content-Security-Policy in public/_headers').toBeTruthy();
    // Strip upgrade-insecure-requests on local http://127.0.0.1 preview server
    const localCsp = cspMatch![1].replace(/;\s*upgrade-insecure-requests\b/g, '');

    const cspViolations: string[] = [];
    const pageErrors: string[] = [];
    const consoleErrors: string[] = [];
    let blockedAnalyticsRequests = 0;

    await page.addInitScript(() => {
      (window as unknown as { __cspViolations: string[] }).__cspViolations = [];
      document.addEventListener('securitypolicyviolation', (e) => {
        (window as unknown as { __cspViolations: string[] }).__cspViolations.push(
          `${e.violatedDirective}: ${e.blockedURI || 'inline'}`
        );
      });
    });

    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    // Inject exact production CSP onto document responses first; fallback() passes non-documents to later routes
    await page.route('**/*', async (route) => {
      const req = route.request();
      if (req.resourceType() === 'document') {
        const response = await route.fetch();
        const headers = { ...response.headers(), 'content-security-policy': localCsp };
        await route.fulfill({ response, headers });
      } else {
        await route.fallback();
      }
    });

    // Registered last (evaluated first in Playwright LIFO) so ad-blocker simulation always intercepts analytics
    await page.route(
      /https:\/\/(cloud\.umami\.is|api-gateway\.umami\.dev|gateway\.umami\.is|static\.cloudflareinsights\.com|cloudflareinsights\.com)\/.*/,
      async (route) => {
        blockedAnalyticsRequests += 1;
        await route.abort('blockedbyclient');
      }
    );

    const cspRoutes = [
      '/',
      '/cases/patient-information-ai-editorial/',
      '/cases/ai-readable-brand-system/',
      '/cases/nordic-web-strategy-ia/',
      '/cases/culture-and-patient-experience/',
      '/how-i-build-with-ai/',
    ];

    for (const routePath of cspRoutes) {
      await page.goto(routePath, { waitUntil: 'networkidle' });
      if (routePath !== '/') {
        await expect(page.locator('astro-island').first()).not.toHaveAttribute('ssr', '');
      }
      cspViolations.push(
        ...(await page.evaluate(() => (window as unknown as { __cspViolations: string[] }).__cspViolations))
      );
    }

    // Verify interactive React island still responds under strict hash-only CSP
    await page.goto('/cases/patient-information-ai-editorial/', { waitUntil: 'networkidle' });
    await expect(page.locator('astro-island').first()).not.toHaveAttribute('ssr', '');
    const tab03 = page.getByRole('tab', { name: /03.*Clinical/i });
    await tab03.scrollIntoViewIfNeeded();
    await tab03.click();
    await expect(tab03).toHaveAttribute('aria-selected', 'true');

    cspViolations.push(
      ...(await page.evaluate(() => (window as unknown as { __cspViolations: string[] }).__cspViolations))
    );

    // If analytics script was rendered in the built HTML, prove the ad-blocker route genuinely intercepted it
    const builtIndex = fs.readFileSync(path.join(process.cwd(), 'dist', 'index.html'), 'utf-8');
    if (builtIndex.includes('cloud.umami.is') || builtIndex.includes('static.cloudflareinsights.com')) {
      expect(
        blockedAnalyticsRequests,
        'Expected analytics requests to be intercepted by ad-blocker simulation'
      ).toBeGreaterThanOrEqual(1);
    }

    expect(cspViolations, `CSP violations detected: ${cspViolations.join('; ')}`).toEqual([]);
    expect(pageErrors, `Page errors under strict CSP / blocked analytics: ${pageErrors.join('; ')}`).toEqual([]);
    expect(
      consoleErrors.filter((msg) => !msg.includes('ERR_BLOCKED_BY_CLIENT')),
      `Unexpected console errors: ${consoleErrors.join('; ')}`
    ).toEqual([]);
  });
});
