---
title: "An AI-Readable Brand System Across Three Countries"
shortTitle: "AI-Readable Brand System"
status: published
ndaChecked: true
order: 2
organization: "Aleris (Sweden, Norway, Denmark)"
period: "2024–2026"
role: "Principal Designer"
scope: "Transforming an unfinished pre-AI brand manual into a single-source online Brand OS serving colleagues, product teams, and multiple AI models."
collaborators: "Manager/sponsor, internal AI projects, product and web teams, country stakeholders"
bottomLine: "One shared English source compiles into a human web reference, exact design tokens as data, a plain-text AI index, and versioned packages across ChatGPT, Claude, and coding agents."
summary: "Rebuilt Aleris's brand guidelines as a versioned online service designed for both humans and LLMs—balancing shared Nordic rules with a 13-question local language specification."
signals:
  - "Brand OS"
  - "Design Tokens as Data"
  - "LLM Governance"
  - "Multi-Market"
---

## The Surface Request

Aleris needed a finished, modern brand manual covering missing digital and interior guidance, everyday templates, and coherent standards across Sweden, Norway, and Denmark.

## The Strings Followed & Root Cause

The previous manual was unfinished, left the reasoning behind design choices undocumented, had contrast issues, and lacked a distinct visual center of gravity. In an organization with strong local ownership and politically sensitive views on branding, derived work diverged sharply across markets and departments.

Worse, a static pre-AI manual was unusable for outside agencies or internal language models trying to generate consistent material. Together with my manager, I initiated a shift from a static PDF to an **online service built for both LLMs and humans**.

## The Messy Middle & Trade-Offs

Writing guidelines for humans and language models exposed a sharp tension: **a human reads an example as an illustration; a model reads it as a template.**

During a corpus audit, I set a binding rule: automated chat and AI examples must never contain clinical instructions (fasting, medication, preparation steps) unless under explicitly controlled, clinically approved configurations. Clinical examples belong only where the sender is clearly licensed clinical staff.

- **Sender-dependent correctness:** *"Fast for six hours before your examination"* is good brand writing in a clinician-signed patient guide and forbidden in an automated chat reply.
- **The creative trade-off:** Clinical moments best demonstrate calm clinical expertise under pressure; moving chat examples to logistics (referrals, arrival times, booking) shows the voice under less pressure, deliberately prioritizing safety over showcase.
- **Real-world corpus drift:** Three and a half months after setting the rule, a review found a live voice page still showing a clinical chat reply, and an English translation pass had carried forward a retired voice test. Example text propagated through versions faster than written rules could catch it—proving AI-readable guidelines require ongoing corpus hygiene and regression checks.

## The System Built & Pragmatic Evidence

- **Single shared English source:** Website, plain-text AI files, and product-team packages build from the same source pages—change a rule once, propagate everywhere.
- **Plain-text AI index & tokens as data:** An index points tools to clean text guides and binding rules without scraping layout; colors and sizes publish as structured data so tools look up exact values instead of guessing.
- **Versioned releases & multi-tool entry points:** Numbered manifests let product teams verify freshness across pasteable briefs, ChatGPT tools, a Swedish language skill in Claude, and coding-agent setups (`CLAUDE.md`).
- **Nordic governance split:** Group-wide rules (color, typography, logo, voice principles, accessibility, patient privacy) apply everywhere; each country answers 13 structured local-language questions without borrowing Swedish conventions for Norwegian or Danish.

## What Changed

- Runs live as a versioned online service built by directing AI coding agents, used by internal AI projects across different language models.
- Sweden's 13-question language layer, writing brief, and templates are live, with initial ChatGPT writing-brief checks passing.
- **Honest limits still open:** Norway and Denmark still need named native-speaker owners for their 13 language answers, PowerPoint tooling still lacks formal tests, and pasted static briefs do not auto-update when central rules change.
