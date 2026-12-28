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
    expect(published.length).toBeGreaterThanOrEqual(1);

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
  });
});
