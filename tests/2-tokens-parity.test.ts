import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { describe, expect, it } from 'vitest';
import { CaseFrontmatterSchema, contrastRatio, isPublishableCase } from '../src/lib/content-schema';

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
  it('verifies all semantic token pairs meet WCAG 2.2 AA contrast thresholds', () => {
    const tokens = JSON.parse(fs.readFileSync(path.join(root, 'tokens', 'design-tokens.json'), 'utf-8'));
    const c = tokens.color;

    const pairs: Array<{ label: string; fg: string; bg: string; min: number }> = [
      { label: 'text.primary on surface.canvas', fg: c.text.primary.$value, bg: c.surface.canvas.$value, min: 4.5 },
      { label: 'text.secondary on surface.canvas', fg: c.text.secondary.$value, bg: c.surface.canvas.$value, min: 4.5 },
      { label: 'text.primary on surface.elevated', fg: c.text.primary.$value, bg: c.surface.elevated.$value, min: 4.5 },
      { label: 'text.primary on surface.subtle', fg: c.text.primary.$value, bg: c.surface.subtle.$value, min: 4.5 },
      { label: 'accent.primary on surface.canvas', fg: c.accent.primary.$value, bg: c.surface.canvas.$value, min: 4.5 },
      { label: 'accent.hover on surface.canvas', fg: c.accent.hover.$value, bg: c.surface.canvas.$value, min: 4.5 },
      { label: 'text.onAccent on accent.primary', fg: c.text.onAccent.$value, bg: c.accent.primary.$value, min: 4.5 },
      { label: 'border.strong on surface.canvas (UI 3:1)', fg: c.border.strong.$value, bg: c.surface.canvas.$value, min: 3.0 },
    ];

    for (const pair of pairs) {
      const ratio = contrastRatio(pair.fg, pair.bg);
      expect(ratio, `${pair.label} contrast ${ratio}:1 < ${pair.min}:1`).toBeGreaterThanOrEqual(pair.min);
    }
  });

  it('keeps generated token artifacts present and marked auto-generated', () => {
    const css = fs.readFileSync(path.join(root, 'src', 'styles', 'tokens.css'), 'utf-8');
    const ts = fs.readFileSync(path.join(root, 'src', 'tokens.ts'), 'utf-8');
    expect(css).toContain('AUTO-GENERATED from tokens/design-tokens.json');
    expect(ts).toContain('AUTO-GENERATED from tokens/design-tokens.json');
  });

  it('generates /llms.txt and /llms-full.txt with 100% parity to published case studies', () => {
    const llmsTxt = fs.readFileSync(path.join(distDir, 'llms.txt'), 'utf-8');
    const llmsFull = fs.readFileSync(path.join(distDir, 'llms-full.txt'), 'utf-8');
    const published = readCases().filter((c) => isPublishableCase(c.data));

    expect(published.length).toBeGreaterThanOrEqual(1);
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
    expect(htmlFiles.length).toBeGreaterThanOrEqual(4);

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
});
