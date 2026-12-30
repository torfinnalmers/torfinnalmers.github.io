import fs from 'node:fs';
import path from 'node:path';

interface TokenLeaf {
  $value: string;
  $type: string;
}

function isLeaf(node: unknown): node is TokenLeaf {
  return typeof node === 'object' && node !== null && '$value' in node && '$type' in node;
}

function flattenTokens(
  obj: Record<string, unknown>,
  prefix: string[] = []
): Array<{ name: string; value: string; type: string }> {
  const results: Array<{ name: string; value: string; type: string }> = [];
  for (const [key, val] of Object.entries(obj)) {
    if (key.startsWith('$') || key === 'meta' || key === 'darkColor') continue;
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

function flattenDarkColorOverrides(
  darkColor: Record<string, unknown> | undefined
): Array<{ name: string; value: string; type: string }> {
  if (!darkColor) return [];
  return flattenTokens({ color: darkColor });
}

export function compileTokensOutput(raw: Record<string, unknown>): {
  css: string;
  ts: string;
  count: number;
} {
  const flat = flattenTokens(raw);
  const darkOverrides = flattenDarkColorOverrides(raw.darkColor as Record<string, unknown> | undefined);

  const cssLines = [
    '/* AUTO-GENERATED from tokens/design-tokens.json — DO NOT EDIT BY HAND. */',
    ':root {',
    ...flat.map((t) => `  --${t.name}: ${t.value};`),
    '}',
    '',
  ];

  if (darkOverrides.length > 0) {
    cssLines.push(
      '@media (prefers-color-scheme: dark) {',
      '  :root:not([data-theme="light"]) {',
      ...darkOverrides.map((t) => `    --${t.name}: ${t.value};`),
      '  }',
      '}',
      '',
      ':root[data-theme="dark"] {',
      ...darkOverrides.map((t) => `  --${t.name}: ${t.value};`),
      '}',
      ''
    );
  }

  const tsLines = [
    '// AUTO-GENERATED from tokens/design-tokens.json — DO NOT EDIT BY HAND.',
    `export const tokenThemeMeta = ${JSON.stringify(raw.meta, null, 2)} as const;`,
    `export const designTokens = ${JSON.stringify(raw, null, 2)} as const;`,
    `export const flatTokens = ${JSON.stringify(flat, null, 2)} as const;`,
    '',
  ];

  return {
    css: cssLines.join('\n'),
    ts: tsLines.join('\n'),
    count: flat.length + darkOverrides.length,
  };
}

const isDirectRun =
  typeof process !== 'undefined' &&
  process.argv[1] &&
  path.resolve(process.argv[1]).endsWith(path.join('scripts', 'build-tokens.ts'));

if (isDirectRun) {
  const root = process.cwd();
  const sourcePath = path.join(root, 'tokens', 'design-tokens.json');
  const cssOutPath = path.join(root, 'src', 'styles', 'tokens.css');
  const tsOutPath = path.join(root, 'src', 'tokens.ts');

  const raw = JSON.parse(fs.readFileSync(sourcePath, 'utf-8'));
  const compiled = compileTokensOutput(raw);

  fs.mkdirSync(path.dirname(cssOutPath), { recursive: true });
  fs.writeFileSync(cssOutPath, compiled.css, 'utf-8');
  fs.writeFileSync(tsOutPath, compiled.ts, 'utf-8');

  console.log(`Built ${compiled.count} design tokens -> src/styles/tokens.css & src/tokens.ts`);
}
