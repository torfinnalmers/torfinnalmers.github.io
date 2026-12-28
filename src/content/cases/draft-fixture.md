---
title: "Unpublished Draft Fixture (Must Never Leak)"
shortTitle: "Draft Fixture"
status: draft
ndaChecked: false
order: 99
organization: "Internal Test Fixture"
period: "2026"
role: "Principal Designer"
scope: "Intentionally unpublished draft fixture proving Suite 2 blocks drafts from built HTML and /llms.txt."
collaborators: "Automated verification harness"
bottomLine: "This draft must never appear in dist/, HTML routes, /llms.txt, or /llms-full.txt."
summary: "Draft fixture used to verify closed publication gating end-to-end."
signals:
  - "Draft Gate Test"
  - "Closed Vocabulary"
---

## The Surface Request

Draft fixture verifying that unpublished drafts cannot leak into production output.

## The Strings Followed & Root Cause

Drafts should remain safe inside source files until explicitly moved to `published` and `ndaChecked: true`.

## The Messy Middle & Trade-Offs

Keeping a live draft fixture in the repo proves the gate works on every build, not just in isolated unit tests.

## The System Built & Pragmatic Evidence

Suite 2 scans built `dist/` files to confirm this draft slug and title never appear anywhere in output.

## What Changed

Zero accidental draft publications.
