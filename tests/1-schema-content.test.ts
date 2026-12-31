import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { describe, expect, it } from 'vitest';
import {
  BANNED_AI_SLOP_TERMS,
  CaseFrontmatterSchema,
  EarlierWorkSchema,
  isPublishableCase,
  PublicationStatusSchema,
  REQUIRED_CASE_HEADINGS,
} from '../src/lib/content-schema';

const root = process.cwd();
const casesDir = path.join(root, 'src', 'content', 'cases');
const earlierDir = path.join(root, 'src', 'content', 'earlier-work');

function readCaseFiles() {
  return fs
    .readdirSync(casesDir)
    .filter((f) => f.endsWith('.md'))
    .map((file) => {
      const fullPath = path.join(casesDir, file);
      const raw = fs.readFileSync(fullPath, 'utf-8');
      const parsed = matter(raw);
      return { file, slug: file.replace(/\.md$/, ''), data: parsed.data, content: parsed.content };
    });
}

describe('Suite 1 — Schema, Content & Governance', () => {
  it('rejects unexamined status terms outside the closed vocabulary', () => {
    for (const invalid of ['active', 'released', 'live', 'wip', '']) {
      expect(PublicationStatusSchema.safeParse(invalid).success).toBe(false);
    }
    for (const valid of ['draft', 'review', 'published']) {
      expect(PublicationStatusSchema.safeParse(valid).success).toBe(true);
    }
  });

  it('requires BOTH published status and ndaChecked=true before publishing', () => {
    expect(isPublishableCase({ status: 'draft', ndaChecked: true })).toBe(false);
    expect(isPublishableCase({ status: 'review', ndaChecked: true })).toBe(false);
    expect(isPublishableCase({ status: 'published', ndaChecked: false })).toBe(false);
    expect(isPublishableCase({ status: 'published', ndaChecked: true })).toBe(true);
  });

  it('validates every case study frontmatter against the strict Zod schema', () => {
    const files = readCaseFiles();
    expect(files.length).toBeGreaterThanOrEqual(2);
    for (const entry of files) {
      const result = CaseFrontmatterSchema.safeParse(entry.data);
      expect(result.success, `Schema failed for ${entry.file}: ${JSON.stringify(result.error?.issues)}`).toBe(true);
    }
  });

  it('enforces all required narrative sections on every published case study', () => {
    const published = readCaseFiles().filter((f) => {
      const parsed = CaseFrontmatterSchema.parse(f.data);
      return isPublishableCase(parsed);
    });
    expect(published.length).toBeGreaterThanOrEqual(4);

    for (const entry of published) {
      for (const heading of REQUIRED_CASE_HEADINGS) {
        expect(entry.content, `${entry.file} is missing "## ${heading}"`).toContain(`## ${heading}`);
      }
    }
  });

  it('validates every earlier-work JSON item against EarlierWorkSchema', () => {
    const files = fs.readdirSync(earlierDir).filter((f) => f.endsWith('.json'));
    expect(files.length).toBeGreaterThanOrEqual(4);
    for (const file of files) {
      const data = JSON.parse(fs.readFileSync(path.join(earlierDir, file), 'utf-8'));
      const result = EarlierWorkSchema.safeParse(data);
      expect(result.success, `Schema failed for ${file}`).toBe(true);
    }
  });

  it('keeps AGENTS.md within its 600-word budget', () => {
    const text = fs.readFileSync(path.join(root, 'AGENTS.md'), 'utf-8');
    const words = text.trim().split(/\s+/).length;
    expect(words, `AGENTS.md has ${words} words (max 600)`).toBeLessThanOrEqual(600);
  });

  it('blocks banned AI-slop buzzwords across all published case studies', () => {
    const published = readCaseFiles().filter((f) => {
      const parsed = CaseFrontmatterSchema.parse(f.data);
      return isPublishableCase(parsed);
    });

    for (const entry of published) {
      const combined = `${entry.data.title} ${entry.data.summary} ${entry.data.bottomLine} ${entry.content}`.toLowerCase();
      for (const term of BANNED_AI_SLOP_TERMS) {
        expect(combined, `${entry.file} contains banned term "${term}"`).not.toContain(term);
      }
    }

    const coreFiles = [
      path.join(root, 'src', 'lib', 'site-data.ts'),
      path.join(root, 'src', 'pages', 'about.astro'),
      path.join(root, 'src', 'pages', 'how-i-build-with-ai.astro'),
      path.join(root, 'src', 'pages', 'index.astro'),
    ];
    for (const file of coreFiles) {
      const text = fs.readFileSync(file, 'utf-8').toLowerCase();
      for (const term of BANNED_AI_SLOP_TERMS) {
        expect(text, `${path.relative(root, file)} contains banned term "${term}"`).not.toContain(term);
      }
    }
  });

  it('keeps public source free of local machine paths, no-publish markers, and real draft cases', () => {
    const srcDir = path.join(root, 'src');
    const localPathRe = /(\/Users\/[A-Za-z0-9._-]+\/|\/home\/[A-Za-z0-9._-]+\/|C:\\Users\\[A-Za-z0-9._-]+\\)/;
    const noPublishRe = new RegExp(
      `\\b(${['DO', 'NOT', 'PUBLISH'].join(' ')}|${['PRIVATE', 'ONLY'].join(' ')})\\b|TODO\\(private\\)`,
      'i'
    );

    function walk(dir: string): string[] {
      const out: string[] = [];
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) out.push(...walk(full));
        else out.push(full);
      }
      return out;
    }

    for (const file of walk(srcDir)) {
      const content = fs.readFileSync(file, 'utf-8');
      const rel = path.relative(root, file);
      expect(localPathRe.test(content), `Local machine path found in ${rel}`).toBe(false);
      expect(noPublishRe.test(content), `No-publish marker found in ${rel}`).toBe(false);
    }

    // Only the synthetic draft-fixture.md may be non-published in public source
    for (const entry of readCaseFiles()) {
      const parsed = CaseFrontmatterSchema.parse(entry.data);
      if (!isPublishableCase(parsed)) {
        expect(entry.file, `Unpublished real draft "${entry.file}" must stay in private workspace`).toBe('draft-fixture.md');
      }
    }
  });

  it('enforces explicit direct and transitive dependency ceilings from tests/dependency-budget.json', () => {
    const budget = JSON.parse(
      fs.readFileSync(path.join(root, 'tests', 'dependency-budget.json'), 'utf-8')
    );
    const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf-8'));
    const lock = JSON.parse(fs.readFileSync(path.join(root, 'package-lock.json'), 'utf-8'));

    const directCount =
      Object.keys(pkg.dependencies ?? {}).length + Object.keys(pkg.devDependencies ?? {}).length;
    const totalInstalled = Object.keys(lock.packages ?? {}).filter((k) => k !== '').length;

    expect(
      directCount,
      `Direct dependencies (${directCount}) exceed ceiling (${budget.maxDirectDependencies}). Check native HTML/CSS/SVG or existing tools before raising tests/dependency-budget.json.`
    ).toBeLessThanOrEqual(budget.maxDirectDependencies);

    expect(
      totalInstalled,
      `Total installed lockfile packages (${totalInstalled}) exceed ceiling (${budget.maxTotalInstalledPackages}).`
    ).toBeLessThanOrEqual(budget.maxTotalInstalledPackages);
  });

  it('verifies every published case plate has matching AVIF and WebP files in public/', () => {
    const published = readCaseFiles().filter((f) => {
      const parsed = CaseFrontmatterSchema.parse(f.data);
      return isPublishableCase(parsed);
    });

    let plateCount = 0;
    for (const entry of published) {
      const parsed = CaseFrontmatterSchema.parse(entry.data);
      if (!parsed.plate) continue;
      plateCount += 1;
      for (const ext of ['avif', 'webp']) {
        const assetPath = path.join(root, 'public', `${parsed.plate.srcBase.replace(/^\//, '')}.${ext}`);
        expect(fs.existsSync(assetPath), `Missing case image asset: ${path.relative(root, assetPath)}`).toBe(true);
        expect(fs.statSync(assetPath).size, `Empty case image asset: ${path.relative(root, assetPath)}`).toBeGreaterThan(0);
      }
    }
    expect(plateCount).toBeGreaterThanOrEqual(1);
  });
});
