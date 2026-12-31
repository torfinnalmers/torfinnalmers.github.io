import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

interface SuiteSpec {
  key: 'suite1_schema_content' | 'suite2_tokens_parity' | 'suite3_a11y_wcag' | 'suite4_visual_e2e';
  label: string;
  runner: 'vitest' | 'playwright';
  file: string;
}

const SUITES: SuiteSpec[] = [
  { key: 'suite1_schema_content', label: 'Suite 1 (Schema & Governance)', runner: 'vitest', file: 'tests/1-schema-content.test.ts' },
  { key: 'suite2_tokens_parity', label: 'Suite 2 (Tokens & /llms.txt Parity)', runner: 'vitest', file: 'tests/2-tokens-parity.test.ts' },
  { key: 'suite3_a11y_wcag', label: 'Suite 3 (WCAG 2.2 AA Browser Audit)', runner: 'playwright', file: 'tests/3-a11y-wcag.spec.ts' },
  { key: 'suite4_visual_e2e', label: 'Suite 4 (Visual & Interactive E2E)', runner: 'playwright', file: 'tests/4-visual-e2e.spec.ts' },
];

const root = process.cwd();
const baselinesPath = path.join(root, 'tests', 'suite-baselines.json');
const updateBaselines = process.argv.includes('--update-baselines');
const allowDecrease = process.argv.includes('--allow-decrease');
const ciStrictMode = process.argv.includes('--ci') || (process.env.CI === 'true' && !updateBaselines);

function runVitest(file: string): { passed: number; failed: number; ok: boolean } {
  const reportFile = path.join(root, '.vitest-report.json');
  if (fs.existsSync(reportFile)) fs.unlinkSync(reportFile);

  const res = spawnSync(
    'npx',
    ['vitest', 'run', file, '--reporter=json', `--outputFile=${reportFile}`],
    { encoding: 'utf-8', stdio: 'pipe' }
  );

  if (!fs.existsSync(reportFile)) {
    console.error(res.stdout);
    console.error(res.stderr);
    return { passed: 0, failed: 1, ok: false };
  }

  const report = JSON.parse(fs.readFileSync(reportFile, 'utf-8'));
  fs.unlinkSync(reportFile);

  const passed = Number(report.numPassedTests || 0);
  const failed = Number(report.numFailedTests || 0);
  const ok = res.status === 0 && failed === 0;
  if (!ok) {
    console.error(res.stdout);
    console.error(res.stderr);
  }
  return { passed, failed, ok };
}

function countPlaywrightSpecs(suiteNode: any): { passed: number; failed: number } {
  let passed = 0;
  let failed = 0;
  for (const spec of suiteNode.specs || []) {
    for (const t of spec.tests || []) {
      if (t.status === 'expected') passed += 1;
      else failed += 1;
    }
  }
  for (const child of suiteNode.suites || []) {
    const sub = countPlaywrightSpecs(child);
    passed += sub.passed;
    failed += sub.failed;
  }
  return { passed, failed };
}

function runPlaywright(file: string): { passed: number; failed: number; ok: boolean } {
  const res = spawnSync('npx', ['playwright', 'test', file, '--reporter=json'], {
    encoding: 'utf-8',
    stdio: 'pipe',
  });

  try {
    const report = JSON.parse(res.stdout);
    let passed = 0;
    let failed = 0;
    for (const s of report.suites || []) {
      const sub = countPlaywrightSpecs(s);
      passed += sub.passed;
      failed += sub.failed;
    }
    const ok = res.status === 0 && failed === 0;
    if (!ok) {
      for (const s of report.suites || []) {
        for (const spec of s.specs || []) {
          for (const t of spec.tests || []) {
            if (t.status !== 'expected') {
              const msg = t.results?.[0]?.error?.message || 'Test failed';
              console.error(`  x ${spec.title}: ${msg.split('\n')[0]}`);
            }
          }
        }
      }
    }
    return { passed, failed, ok };
  } catch {
    console.error(res.stdout);
    console.error(res.stderr);
    return { passed: 0, failed: 1, ok: false };
  }
}

const baselines: Record<string, number> = JSON.parse(fs.readFileSync(baselinesPath, 'utf-8'));
const counts: Record<string, number> = {};
let hasError = false;

console.log('\nRunning four-suite verification with per-suite ratcheting count guard...\n');

for (const suite of SUITES) {
  const result = suite.runner === 'vitest' ? runVitest(suite.file) : runPlaywright(suite.file);
  counts[suite.key] = result.passed;
  const minRequired = baselines[suite.key] ?? 0;

  if (!result.ok) {
    console.error(`FAIL  ${suite.label}: ${result.passed} passed, ${result.failed} failed`);
    hasError = true;
  } else if (result.passed < minRequired && !(updateBaselines && allowDecrease)) {
    console.error(
      `BLOCK ${suite.label}: ${result.passed} passed — dropped below ratcheted baseline (${minRequired})!`
    );
    hasError = true;
  } else {
    const ratchetNote = result.passed > minRequired ? ` (new high! baseline ${minRequired} -> ${result.passed})` : '';
    console.log(`PASS  ${suite.label}: ${result.passed} passed (baseline >= ${minRequired})${ratchetNote}`);
  }
}

if (hasError) {
  console.error('\nVerification FAILED. Fix failing tests or investigate dropped suite counts.\n');
  process.exit(1);
}

// Automatically ratchet baselines upward locally; fail loudly in CI so ratchets are always committed
const updated = { ...baselines };
let ratcheted = false;
const unratchetedInCi: string[] = [];
for (const [k, v] of Object.entries(counts)) {
  if (v > (updated[k] ?? 0)) {
    if (ciStrictMode) {
      unratchetedInCi.push(`${k}: passed ${v} > committed baseline ${updated[k] ?? 0}`);
    } else {
      updated[k] = v;
      ratcheted = true;
    }
  } else if (updateBaselines && allowDecrease && v !== updated[k]) {
    updated[k] = v;
    ratcheted = true;
  }
}

if (unratchetedInCi.length > 0) {
  console.error(
    `\nCI RATCHET BLOCK: new tests are passing without updated tests/suite-baselines.json:\n  - ${unratchetedInCi.join('\n  - ')}\nRun "npm run verify:update-baselines" locally and commit tests/suite-baselines.json.\n`
  );
  process.exit(1);
}

if (ratcheted) {
  fs.writeFileSync(baselinesPath, `${JSON.stringify(updated, null, 2)}\n`, 'utf-8');
  console.log('\nRatcheted tests/suite-baselines.json upward to lock in new test counts.');
}

const total = Object.values(counts).reduce((a, b) => a + b, 0);
console.log(`\nALL 4 SUITES GREEN — ${total} total passing checks verified.\n`);
