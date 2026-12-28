import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';

const SCREENSHOT_DIR = path.join(process.cwd(), 'review-screenshots');

test.describe('Suite 4 — Functional & Visual Verification', () => {
  test('renders core pages without console errors or failed requests', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => consoleErrors.push(err.message));

    for (const route of ['/', '/cases/patient-information-ai-editorial/', '/how-i-build-with-ai/', '/system/']) {
      const response = await page.goto(route, { waitUntil: 'networkidle' });
      expect(response?.status(), `Unexpected status on ${route}`).toBe(200);
    }
    expect(consoleErrors).toEqual([]);
  });

  test('SafetyGatesDiagram React island works via click and keyboard', async ({ page }) => {
    await page.goto('/cases/patient-information-ai-editorial/', { waitUntil: 'networkidle' });

    const gate01 = page.getByRole('button', { name: /01 · Content Integrity/i });
    const gate05 = page.getByRole('button', { name: /05 · 4,000\+ Tests/i });
    const gate03 = page.getByRole('button', { name: /03 · Tiered Clinical Approval/i });

    await expect(gate01).toHaveAttribute('aria-pressed', 'true');

    // Click interaction
    await gate05.click();
    await expect(gate05).toHaveAttribute('aria-pressed', 'true');
    await expect(gate01).toHaveAttribute('aria-pressed', 'false');
    await expect(page.getByText(/blocks the upload/i)).toBeVisible();

    // Keyboard interaction
    await gate03.focus();
    await page.keyboard.press('Enter');
    await expect(gate03).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByText(/fresh sign-off/i)).toBeVisible();
  });

  test('captures desktop and mobile review screenshots for visual judgment', async ({ page }) => {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

    const shots = [
      { route: '/', name: 'home-desktop.png', width: 1440, height: 900 },
      { route: '/', name: 'home-mobile.png', width: 390, height: 844 },
      { route: '/cases/patient-information-ai-editorial/', name: 'case01-desktop.png', width: 1440, height: 900 },
      { route: '/system/', name: 'system-desktop.png', width: 1440, height: 900 },
    ];

    for (const shot of shots) {
      await page.setViewportSize({ width: shot.width, height: shot.height });
      await page.goto(shot.route, { waitUntil: 'networkidle' });
      const outPath = path.join(SCREENSHOT_DIR, shot.name);
      await page.screenshot({ path: outPath, fullPage: true });
      expect(fs.existsSync(outPath)).toBe(true);
    }
  });
});
