import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { describe, expect, it } from 'vitest';
import { compileTokensOutput } from '../scripts/build-tokens';
import { CaseFrontmatterSchema, contrastRatio, isPublishableCase } from '../src/lib/content-schema';
import { HOW_I_BUILD } from '../src/lib/site-data';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const casesDir = path.join(root, 'src', 'content', 'cases');

function readCases() {
  return fs
    .readdirSync(casesDir)
    .filter((f) => f.endsWith('.md'))
    .map((file) => {
      const parsed = matter(fs.readFileSync(path.join(casesDir, file), 'utf-8'));
      const data = CaseFrontmatterSchema.parse(parsed.data);
      return { slug: file.replace(/\.md$/, ''), data };
    });
}

function walkHtmlFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtmlFiles(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

describe('Suite 2 — Design Tokens & Single-Source Parity', () => {
  it('verifies all light, dark, book-cover, and semantic token pairs meet WCAG 2.2 AA', () => {
    const tokens = JSON.parse(fs.readFileSync(path.join(root, 'tokens', 'design-tokens.json'), 'utf-8'));
    const c = tokens.color;
    const d = tokens.darkColor;

    const pairs: Array<{ label: string; fg: string; bg: string; min: number }> = [
      // Light mode core
      { label: 'light text.primary on surface.canvas', fg: c.text.primary.$value, bg: c.surface.canvas.$value, min: 4.5 },
      { label: 'light text.secondary on surface.canvas', fg: c.text.secondary.$value, bg: c.surface.canvas.$value, min: 4.5 },
      { label: 'light text.primary on surface.subtle', fg: c.text.primary.$value, bg: c.surface.subtle.$value, min: 4.5 },
      { label: 'light text.primary on surface.selected', fg: c.text.primary.$value, bg: c.surface.selected.$value, min: 4.5 },
      { label: 'light text.link on surface.canvas', fg: c.text.link.$value, bg: c.surface.canvas.$value, min: 4.5 },
      { label: 'light text.linkHover on surface.canvas', fg: c.text.linkHover.$value, bg: c.surface.canvas.$value, min: 4.5 },
      { label: 'light text.linkVisited on surface.canvas', fg: c.text.linkVisited.$value, bg: c.surface.canvas.$value, min: 4.5 },
      { label: 'light accent.ink on surface.canvas', fg: c.accent.ink.$value, bg: c.surface.canvas.$value, min: 4.5 },
      { label: 'light accent.ink on surface.selected', fg: c.accent.ink.$value, bg: c.surface.selected.$value, min: 4.5 },
      { label: 'text.onAccent on accent.primary (gold CTA)', fg: c.text.onAccent.$value, bg: c.accent.primary.$value, min: 4.5 },
      { label: 'text.onAccent on accent.hover (gold CTA deep)', fg: c.text.onAccent.$value, bg: c.accent.hover.$value, min: 4.5 },
      { label: 'light text.onContrast on surface.contrast (dark wool band)', fg: c.text.onContrast.$value, bg: c.surface.contrast.$value, min: 4.5 },
      { label: 'light accent.onContrast on surface.contrast', fg: c.accent.onContrast.$value, bg: c.surface.contrast.$value, min: 4.5 },
      { label: 'light border.strong on surface.canvas (UI 3:1)', fg: c.border.strong.$value, bg: c.surface.canvas.$value, min: 3.0 },
      // Light interior semantic slips
      { label: 'light interior.validInk on validBg', fg: c.interior.validInk.$value, bg: c.interior.validBg.$value, min: 4.5 },
      { label: 'light interior.autoInk on autoBg', fg: c.interior.autoInk.$value, bg: c.interior.autoBg.$value, min: 4.5 },
      { label: 'light interior.blockInk on blockBg', fg: c.interior.blockInk.$value, bg: c.interior.blockBg.$value, min: 4.5 },
      // Exterior cloth book covers (Home /)
      { label: 'book.onCover on book.pine', fg: c.book.onCover.$value, bg: c.book.pine.$value, min: 4.5 },
      { label: 'book.onCover on book.chestnut', fg: c.book.onCover.$value, bg: c.book.chestnut.$value, min: 4.5 },
      { label: 'book.onCover on book.indigo', fg: c.book.onCover.$value, bg: c.book.indigo.$value, min: 4.5 },
      { label: 'book.onCover on book.moss', fg: c.book.onCover.$value, bg: c.book.moss.$value, min: 4.5 },
      { label: 'book.foil on book.pine', fg: c.book.foil.$value, bg: c.book.pine.$value, min: 4.5 },
      { label: 'book.foil on book.chestnut', fg: c.book.foil.$value, bg: c.book.chestnut.$value, min: 4.5 },
      { label: 'book.foil on book.indigo', fg: c.book.foil.$value, bg: c.book.indigo.$value, min: 4.5 },
      { label: 'book.foil on book.moss', fg: c.book.foil.$value, bg: c.book.moss.$value, min: 4.5 },
      // Dark Forest Wool mode
      { label: 'dark text.primary on surface.canvas', fg: d.text.primary.$value, bg: d.surface.canvas.$value, min: 4.5 },
      { label: 'dark text.primary on surface.subtle', fg: d.text.primary.$value, bg: d.surface.subtle.$value, min: 4.5 },
      { label: 'dark text.primary on surface.selected', fg: d.text.primary.$value, bg: d.surface.selected.$value, min: 4.5 },
      { label: 'dark text.secondary on surface.canvas', fg: d.text.secondary.$value, bg: d.surface.canvas.$value, min: 4.5 },
      { label: 'dark text.secondary on surface.subtle', fg: d.text.secondary.$value, bg: d.surface.subtle.$value, min: 4.5 },
      { label: 'dark text.link on surface.canvas', fg: d.text.link.$value, bg: d.surface.canvas.$value, min: 4.5 },
      { label: 'dark accent.ink on surface.canvas', fg: d.accent.ink.$value, bg: d.surface.canvas.$value, min: 4.5 },
      { label: 'dark text.onContrast on surface.contrast (gold band)', fg: d.text.onContrast.$value, bg: d.surface.contrast.$value, min: 4.5 },
      { label: 'dark text.onContrastMuted on surface.contrast', fg: d.text.onContrastMuted.$value, bg: d.surface.contrast.$value, min: 4.5 },
      { label: 'dark status.ok on surface.canvas', fg: d.status.ok.$value, bg: d.surface.canvas.$value, min: 4.5 },
      { label: 'dark status.warn on surface.canvas', fg: d.status.warn.$value, bg: d.surface.canvas.$value, min: 4.5 },
      { label: 'dark status.block on surface.canvas', fg: d.status.block.$value, bg: d.surface.canvas.$value, min: 4.5 },
      { label: 'dark border.strong on surface.canvas (UI 3:1)', fg: d.border.strong.$value, bg: d.surface.canvas.$value, min: 3.0 },
      { label: 'dark interior.validInk on validBg', fg: d.interior.validInk.$value, bg: d.interior.validBg.$value, min: 4.5 },
      { label: 'dark interior.autoInk on autoBg', fg: d.interior.autoInk.$value, bg: d.interior.autoBg.$value, min: 4.5 },
      { label: 'dark interior.blockInk on blockBg', fg: d.interior.blockInk.$value, bg: d.interior.blockBg.$value, min: 4.5 },
      // Data viz UI contrast (3:1+)
      { label: 'light viz.series1 on surface.canvas (UI 3:1)', fg: c.viz.series1.$value, bg: c.surface.canvas.$value, min: 3.0 },
      { label: 'light viz.series2 on surface.canvas (UI 3:1)', fg: c.viz.series2.$value, bg: c.surface.canvas.$value, min: 3.0 },
      { label: 'light viz.series3 on surface.canvas (UI 3:1)', fg: c.viz.series3.$value, bg: c.surface.canvas.$value, min: 3.0 },
      { label: 'light viz.series4 on surface.canvas (UI 3:1)', fg: c.viz.series4.$value, bg: c.surface.canvas.$value, min: 3.0 },
      { label: 'light viz.risk on surface.canvas (UI 3:1)', fg: c.viz.risk.$value, bg: c.surface.canvas.$value, min: 3.0 },
      { label: 'dark viz.series1 on surface.canvas (UI 3:1)', fg: d.viz.series1.$value, bg: d.surface.canvas.$value, min: 3.0 },
      { label: 'dark viz.series2 on surface.canvas (UI 3:1)', fg: d.viz.series2.$value, bg: d.surface.canvas.$value, min: 3.0 },
      { label: 'dark viz.series3 on surface.canvas (UI 3:1)', fg: d.viz.series3.$value, bg: d.surface.canvas.$value, min: 3.0 },
      { label: 'dark viz.series4 on surface.canvas (UI 3:1)', fg: d.viz.series4.$value, bg: d.surface.canvas.$value, min: 3.0 },
      { label: 'dark viz.risk on surface.canvas (UI 3:1)', fg: d.viz.risk.$value, bg: d.surface.canvas.$value, min: 3.0 },
    ];

    for (const pair of pairs) {
      const ratio = contrastRatio(pair.fg, pair.bg);
      expect(ratio, `${pair.label} contrast ${ratio}:1 < ${pair.min}:1`).toBeGreaterThanOrEqual(pair.min);
    }
  });

  it('keeps generated token artifacts present and byte-identical to design-tokens.json', () => {
    const raw = JSON.parse(fs.readFileSync(path.join(root, 'tokens', 'design-tokens.json'), 'utf-8'));
    const expected = compileTokensOutput(raw);
    const css = fs.readFileSync(path.join(root, 'src', 'styles', 'tokens.css'), 'utf-8');
    const ts = fs.readFileSync(path.join(root, 'src', 'tokens.ts'), 'utf-8');
    expect(css).toContain('AUTO-GENERATED from tokens/design-tokens.json');
    expect(ts).toContain('AUTO-GENERATED from tokens/design-tokens.json');
    expect(css, 'src/styles/tokens.css drifted from tokens/design-tokens.json — run npm run tokens').toBe(expected.css);
    expect(ts, 'src/tokens.ts drifted from tokens/design-tokens.json — run npm run tokens').toBe(expected.ts);
  });

  it('generates /llms.txt and /llms-full.txt with 100% parity to published case studies', () => {
    const llmsTxt = fs.readFileSync(path.join(distDir, 'llms.txt'), 'utf-8');
    const llmsFull = fs.readFileSync(path.join(distDir, 'llms-full.txt'), 'utf-8');
    const published = readCases().filter((c) => isPublishableCase(c.data));

    expect(published.length).toBeGreaterThanOrEqual(4);
    for (const entry of published) {
      expect(fs.existsSync(path.join(distDir, 'cases', entry.slug, 'index.html'))).toBe(true);
      expect(llmsTxt).toContain(entry.data.title);
      expect(llmsTxt).toContain(`/cases/${entry.slug}/`);
      expect(llmsFull).toContain(entry.data.title);
    }
  });

  it('never leaks draft or NDA-unchecked cases into dist/, HTML, or /llms.txt', () => {
    const unpublished = readCases().filter((c) => !isPublishableCase(c.data));
    expect(unpublished.length).toBeGreaterThanOrEqual(1);

    const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
    const llmsTxt = fs.readFileSync(path.join(distDir, 'llms.txt'), 'utf-8');
    const llmsFull = fs.readFileSync(path.join(distDir, 'llms-full.txt'), 'utf-8');

    for (const entry of unpublished) {
      expect(fs.existsSync(path.join(distDir, 'cases', entry.slug))).toBe(false);
      expect(indexHtml).not.toContain(entry.data.title);
      expect(llmsTxt).not.toContain(entry.data.title);
      expect(llmsTxt).not.toContain(entry.slug);
      expect(llmsFull).not.toContain(entry.data.title);
    }
  });

  it('ensures all internal links in built HTML resolve to real files in dist/', () => {
    const htmlFiles = walkHtmlFiles(distDir);
    expect(htmlFiles.length).toBeGreaterThanOrEqual(9);

    const hrefRegex = /href="(\/[^"#?]*)"/g;
    for (const file of htmlFiles) {
      const html = fs.readFileSync(file, 'utf-8');
      for (const match of html.matchAll(hrefRegex)) {
        const href = match[1];
        const clean = href.replace(/^\//, '');
        const directPath = path.join(distDir, clean);
        const indexPath = path.join(distDir, clean, 'index.html');
        const exists = fs.existsSync(directPath) || fs.existsSync(indexPath);
        expect(exists, `Broken internal link "${href}" in ${path.relative(distDir, file)}`).toBe(true);
      }
    }
  });

  it('enforces locked 3-link primary nav and /about + /404 + /llms parity', () => {
    const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
    const navMatch = indexHtml.match(/<nav aria-label="Primary">([\s\S]*?)<\/nav>/);
    expect(navMatch, 'Primary nav not found in built index.html').toBeTruthy();

    const navLabels = [...(navMatch?.[1].matchAll(/<a[^>]*>([\s\S]*?)<\/a>/g) || [])].map((m) =>
      m[1].trim()
    );
    expect(navLabels).toEqual(['Work', 'How I build with AI', 'About']);

    expect(fs.existsSync(path.join(distDir, 'about', 'index.html'))).toBe(true);
    expect(
      fs.existsSync(path.join(distDir, '404.html')) ||
        fs.existsSync(path.join(distDir, '404', 'index.html'))
    ).toBe(true);

    const llmsTxt = fs.readFileSync(path.join(distDir, 'llms.txt'), 'utf-8');
    const llmsFull = fs.readFileSync(path.join(distDir, 'llms-full.txt'), 'utf-8');
    expect(llmsTxt).toContain('/about/');
    expect(llmsTxt).toContain('/how-i-build-with-ai/');
    expect(llmsFull).toContain('# About & Working Principles');
    expect(llmsFull).toContain(`# ${HOW_I_BUILD.title}`);
  });

  it('enforces Felt Canvas Gold hard rules in CSS and built HTML (no pure #fff/#000, no exterior covers inside cases, no CDN fonts, no inline styles)', () => {
    const tokensRaw = fs.readFileSync(path.join(root, 'tokens', 'design-tokens.json'), 'utf-8');
    const globalCss = fs.readFileSync(path.join(root, 'src', 'styles', 'global.css'), 'utf-8');

    expect(tokensRaw.toLowerCase()).not.toMatch(/#(ffffff|000000)\b/);
    expect(globalCss.toLowerCase()).not.toMatch(/#(ffffff|000000)\b/);
    expect(globalCss.toLowerCase()).not.toContain('text-transform: uppercase');

    const htmlFiles = walkHtmlFiles(distDir);
    for (const file of htmlFiles) {
      const html = fs.readFileSync(file, 'utf-8');
      const rel = path.relative(distDir, file);
      expect(html, `External Google Fonts CDN found in ${rel}`).not.toContain('fonts.googleapis.com');
      expect(html, `Inline style attribute found in ${rel}`).not.toMatch(/\sstyle="/);
      if (rel.startsWith(`cases${path.sep}`)) {
        expect(html, `Exterior book cover leaked into interior case ${rel}`).not.toContain('book-cover');
        expect(html, `Exterior gold glyph leaked into interior case ${rel}`).not.toContain('fg-g0');
      }
    }
  });

  it('ships complete webmaster/SEO artifacts (favicons, OG image, robots.txt, sitemap.xml, canonical, JSON-LD)', () => {
    const requiredPublicArtifacts = [
      'favicon.ico',
      'favicon.svg',
      'apple-touch-icon.png',
      'icon-192.png',
      'icon-512.png',
      'site.webmanifest',
      'og-image.png',
      'robots.txt',
      'sitemap.xml',
    ];
    for (const artifact of requiredPublicArtifacts) {
      const fullPath = path.join(distDir, artifact);
      expect(fs.existsSync(fullPath), `Missing built webmaster artifact dist/${artifact}`).toBe(true);
      expect(fs.statSync(fullPath).size, `Empty webmaster artifact dist/${artifact}`).toBeGreaterThan(0);
    }

    const robots = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf-8');
    expect(robots).toContain('Sitemap: https://torfinn.work/sitemap.xml');

    const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf-8');
    expect(sitemap).toContain('<loc>https://torfinn.work/</loc>');
    expect(sitemap).toContain('<loc>https://torfinn.work/about/</loc>');
    expect(sitemap).toContain('<loc>https://torfinn.work/how-i-build-with-ai/</loc>');
    const published = readCases().filter((c) => isPublishableCase(c.data));
    for (const entry of published) {
      expect(sitemap).toContain(`<loc>https://torfinn.work/cases/${entry.slug}/</loc>`);
    }
    const unpublished = readCases().filter((c) => !isPublishableCase(c.data));
    for (const entry of unpublished) {
      expect(sitemap).not.toContain(entry.slug);
    }
    expect(sitemap).not.toContain('404');

    const htmlFiles = walkHtmlFiles(distDir);
    for (const file of htmlFiles) {
      const html = fs.readFileSync(file, 'utf-8');
      const rel = path.relative(distDir, file);
      expect(html, `Missing og:title in ${rel}`).toContain('property="og:title"');
      expect(html, `Missing og:image in ${rel}`).toContain('property="og:image"');
      expect(html, `Missing twitter:card in ${rel}`).toContain('name="twitter:card"');
      expect(html, `Missing theme-color in ${rel}`).toContain('name="theme-color"');
      if (rel === '404.html') {
        expect(html, '404.html must emit noindex meta').toContain('name="robots" content="noindex, follow"');
        expect(html, '404.html must not emit canonical').not.toContain('rel="canonical"');
        expect(html, '404.html must not emit og:url').not.toContain('property="og:url"');
      } else {
        const canonicalMatch = html.match(/<link rel="canonical" href="([^"]+)"/);
        expect(canonicalMatch, `Missing canonical link in ${rel}`).toBeTruthy();
        expect(canonicalMatch![1], `Canonical in ${rel} must use https://torfinn.work/.../`).toMatch(
          /^https:\/\/torfinn\.work\/(.*\/)?$/
        );
      }
      if (
        rel === 'index.html' ||
        rel === `about${path.sep}index.html` ||
        rel === `how-i-build-with-ai${path.sep}index.html` ||
        rel.startsWith(`cases${path.sep}`)
      ) {
        const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
        expect(ldMatches.length, `Missing JSON-LD structured data in ${rel}`).toBeGreaterThanOrEqual(1);
        for (const m of ldMatches) {
          expect(() => JSON.parse(m[1]), `Invalid JSON-LD in ${rel}`).not.toThrow();
        }
      }
    }
  });

  it('ships hardened Cloudflare _headers with exact SHA-256 CSP hashes matching all built inline scripts and styles', () => {
    const headersPath = path.join(distDir, '_headers');
    expect(fs.existsSync(headersPath), 'Missing dist/_headers').toBe(true);
    const headersText = fs.readFileSync(headersPath, 'utf-8');

    expect(headersText).toContain('Strict-Transport-Security:');
    expect(headersText).toContain('X-Content-Type-Options: nosniff');
    expect(headersText).toContain('X-Frame-Options: DENY');
    expect(headersText).toContain('Referrer-Policy: strict-origin-when-cross-origin');
    expect(headersText).toContain('Permissions-Policy:');
    expect(headersText).toContain('X-Robots-Tag: noindex');

    const cspMatch = headersText.match(/Content-Security-Policy:\s*(.+)/);
    expect(cspMatch, 'Missing Content-Security-Policy header in dist/_headers').toBeTruthy();
    const csp = cspMatch![1];
    expect(csp, 'CSP must not use unsafe-inline').not.toContain("'unsafe-inline'");
    expect(csp, 'CSP must not use unsafe-eval').not.toContain("'unsafe-eval'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain('https://cloud.umami.is');

    // Every executable inline <script> and every <style> tag in dist/**/*.html must have its SHA-256 hash in CSP
    const htmlFiles = walkHtmlFiles(distDir);
    for (const file of htmlFiles) {
      const html = fs.readFileSync(file, 'utf-8');
      const rel = path.relative(distDir, file);
      for (const m of html.matchAll(
        /<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/g
      )) {
        const hash = crypto.createHash('sha256').update(m[1], 'utf8').digest('base64');
        expect(
          csp,
          `Inline <script> hash sha256-${hash} in ${rel} is missing from dist/_headers CSP`
        ).toContain(`'sha256-${hash}'`);
      }
      for (const m of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)) {
        const hash = crypto.createHash('sha256').update(m[1], 'utf8').digest('base64');
        expect(
          csp,
          `Inline <style> hash sha256-${hash} in ${rel} is missing from dist/_headers CSP`
        ).toContain(`'sha256-${hash}'`);
      }
    }
  });
});
