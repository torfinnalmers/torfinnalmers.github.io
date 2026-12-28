import fs from 'node:fs';
import path from 'node:path';

interface TokenLeaf {
  $value: string;
  $type: string;
}

function isLeaf(node: unknown): node is TokenLeaf {
  return typeof node === 'object' && node !== null && '$value' in node && '$type' in node;
}

function flattenTokens(obj: Record<string, unknown>, prefix: string[] = []): Array<{ name: string; value: string; type: string }> {
  const results: Array<{ name: string; value: string; type: string }> = [];
  for (const [key, val] of Object.entries(obj)) {
    if (key.startsWith('$') || key === 'meta') continue;
    if (isLeaf(val)) {
      results.push({
        name: [...prefix, key].join('-'),
        value: val.$value,
        type: val.$type,
      });
    } else if (typeof val === 'object' && val !== null) {
      results.push(...flattenTokens(val as Record<string, unknown>, [...prefix, key]));
    }
  }
  return results;
}

const root = process.cwd();
const sourcePath = path.join(root, 'tokens', 'design-tokens.json');
const cssOutPath = path.join(root, 'src', 'styles', 'tokens.css');
const tsOutPath = path.join(root, 'src', 'tokens.ts');

const raw = JSON.parse(fs.readFileSync(sourcePath, 'utf-8'));
const flat = flattenTokens(raw);

fs.mkdirSync(path.dirname(cssOutPath), { recursive: true });

const cssLines = [
  '/* AUTO-GENERATED from tokens/design-tokens.json — DO NOT EDIT BY HAND. */',
  ':root {',
  ...flat.map((t) => `  --${t.name}: ${t.value};`),
  '}',
  '',
];
fs.writeFileSync(cssOutPath, cssLines.join('\n'), 'utf-8');

const tsLines = [
  '// AUTO-GENERATED from tokens/design-tokens.json — DO NOT EDIT BY HAND.',
  `export const tokenThemeMeta = ${JSON.stringify(raw.meta, null, 2)} as const;`,
  `export const designTokens = ${JSON.stringify(raw, null, 2)} as const;`,
  `export const flatTokens = ${JSON.stringify(flat, null, 2)} as const;`,
  '',
];
fs.writeFileSync(tsOutPath, tsLines.join('\n'), 'utf-8');

console.log(`Built ${flat.length} design tokens -> src/styles/tokens.css & src/tokens.ts`);
