# AGENTS.md — Portfolio Harness Rules

This repository builds Torfinn Almers's public portfolio site: a content-first static web site (Astro + React + TypeScript) designed for both human readers and LLM evaluators (`/llms.txt`).

## What Must Never Break

1. **Closed publication vocabulary:** Case studies may only use `status: draft | review | published`. Only entries with `status: published` **and** `ndaChecked: true` may appear in built HTML or `/llms.txt`. Unknown statuses must fail validation.
2. **Single visual source:** All visual choices (colors, typography, spacing, radii) live in `tokens/design-tokens.json`. Never hand-edit generated files (`src/styles/tokens.css`, `src/tokens.ts`). Run `npm run tokens` after editing tokens.
3. **Single content source:** Human pages, `/llms.txt`, and `/llms-full.txt` are generated from the same content collections. Never maintain hand-copied parallel summaries.
4. **WCAG 2.2 AA is non-negotiable:** Every foreground/background token pair and every built route (desktop and mobile) must pass automated contrast and axe-core checks.
5. **Fail-first checks:** A new test or check must be seen failing on a real violation before being trusted.
6. **Per-suite ratcheting counts:** `tests/suite-baselines.json` records minimum passing test counts for each of the four suites independently. Never lower a baseline without explicit human approval.
7. **Voice discipline:** Calm, concrete, evidence-led prose. Follow the `plain-english` skill across body copy, headings, eyebrows, and diagram labels (plain existing words; no coined terms or riddle-like headings), in addition to the banned AI-slop terms enforced by Suite 1.
8. **Privacy & NDA boundary:** Never copy private career notes, employer internal files, patient data, or unverified NDA content into this repository.
9. **Dependency discipline:** Before installing any new package, check whether Astro, native HTML/CSS/SVG, or an existing dependency already covers the need. State the direct + transitive package delta and `npm audit` impact before installing. Triage `npm audit` by actual exposure (shipped client bundle vs. build/test-only toolchain), and never run `npm audit fix --force` without explicit approval. Suite 1 enforces `tests/dependency-budget.json` automatically; never raise the ceiling without explicit human approval.

## Required Verification Before Finishing Any Task

Run the full verification pipeline and report exact per-suite counts:

```bash
npm run verify
```

Do not claim a change is done until all four suites and the per-suite ratcheting count guard pass green.

## Instruction Budget

Keep this file under **600 words**. Suite 1 enforces this budget automatically.
