# Torfinn Almers — Portfolio (torfinn.work)

A content-first, AI-readable portfolio built with **Astro, React, and TypeScript**, hosted as static assets on **Cloudflare Workers** (`wrangler.jsonc`), and guarded by a four-suite verification harness.

## Architectural Decisions

- **Why Astro + React + TypeScript (instead of Next.js):** This site is a content-first publishing system with a few interactive React diagrams, not a stateful web app. Astro gives built-in typed content schemas (Zod), zero-JS semantic HTML for speed and LLM readability, and zero hosting lock-in—while React + TypeScript powers interactive system diagrams.
- **Why a built-in `/system` page (instead of Storybook for v1):** For a ~10-component personal site, Storybook adds a second build pipeline without a multi-team payoff. `/system` renders live W3C design tokens (with computed WCAG contrast ratios) and UI primitives directly in the site, tested by Playwright and axe-core, while keeping `tokens/design-tokens.json` W3C-formatted so it plugs cleanly into Storybook on larger teams.
- **Why Cloudflare Workers static assets + GitHub Actions:** Static HTML, assets, and strict security headers (`public/_headers`) are served at the edge from `dist/` with no backend or auth surface. Publishing runs from `.github/workflows/ci.yml` on pushes to `main` (and manual `workflow_dispatch`) only after all four test suites and the ratcheting count guard pass, using `cloudflare/wrangler-action` with `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository secrets. Custom domains (`torfinn.work`, `www.torfinn.work`) are managed on the `portfolio` Worker in Cloudflare.
- **Why `/llms.txt` and `/llms-full.txt`:** Generated at build time from the exact same published content collection as human pages—so machine-readable summaries never drift from the live site.

## The Four-Suite Harness

Every change is checked by four independently counted suites (`npm run verify`):

1. **Suite 1 (`tests/1-schema-content.test.ts`):** Closed publication vocabulary (`draft | review | published`), NDA gate, required case-study sections, case image asset checks, `AGENTS.md` word budget (`<= 600` words), dependency budget ceiling, and anti-AI-slop linter.
2. **Suite 2 (`tests/2-tokens-parity.test.ts`):** WCAG 2.2 AA token contrast math (`>= 4.5:1` text, `>= 3:1` UI), `/llms.txt` & `/llms-full.txt` parity with published routes, zero draft leaks, internal link integrity, and SHA-256 CSP header verification.
3. **Suite 3 (`tests/3-a11y-wcag.spec.ts`):** Real-browser Playwright + `@axe-core/playwright` WCAG 2.2 AA audit on every route at desktop (`1440px`) and mobile (`390px`), heading hierarchy, skip-link, keyboard focus, and minimum body font size.
4. **Suite 4 (`tests/4-visual-e2e.spec.ts`):** Interactive React diagram behavior (click + keyboard), zero console errors, strict CSP enforcement, and desktop/mobile visual review screenshots (`review-screenshots/`).
5. **Ratcheting Count Guard (`scripts/check-suite-counts.ts`):** Fails CI if any individual suite drops below its recorded minimum in `tests/suite-baselines.json`.

## Commands

```bash
npm install
npm run dev        # Build tokens + start local dev server
npm run build      # Build tokens + typecheck + static production build
npm run verify     # Full build + all 4 suites + per-suite ratcheting count guard
```

## Publishing

1. Merge verified changes to `main`.
2. GitHub Actions runs `verify` (`npm run verify`).
3. When `verify` passes on `main` (and `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` are set in repository secrets), the `deploy` job builds `dist/` and deploys it to the `portfolio` Worker via Wrangler.
4. For an emergency manual deploy from a local machine signed in to Wrangler: `npm run build && npx wrangler deploy`.
