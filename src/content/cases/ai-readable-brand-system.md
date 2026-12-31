---
title: "A brand system built for humans and AI"
shortTitle: "Brand system for humans & AI"
status: published
ndaChecked: true
order: 3
organization: "Aleris Scandinavia"
period: "2024–present"
role: "Principal Designer"
scope: "Turning an unfinished pre-AI brand manual into a single-source online brand system for colleagues, product teams, and AI tools."
collaborators: "Manager/sponsor, internal AI projects, product and web teams, country stakeholders"
bottomLine: "One shared English source builds a web reference, machine-readable design values, a plain-text AI index, and versioned packages for ChatGPT, Claude, and coding agents."
summary: "Rebuilt Aleris's brand guidelines as a versioned online service designed for both humans and LLMs—balancing shared Nordic rules with a 13-question local language specification."
---

## How it started

Aleris needed a finished, modern brand manual covering missing digital and interior guidance, everyday templates, and coherent standards across Sweden, Norway, and Denmark.

## Root cause

The earlier manual was unfinished and left out digital guidance, contrast standards, and the reasoning behind design choices. Across Sweden, Norway, and Denmark, teams needed clear shared rules they could apply locally without starting from scratch.

A static PDF also couldn't serve internal AI tools or outside partners who needed up-to-date rules. Together with my manager, I initiated a shift to an **online service built for both humans and language models**.

## Constraints and trade-offs

Writing guidelines for humans and language models exposed a sharp tension: **a human reads an example as an illustration; a model reads it as a template.**

During an audit of existing examples, I set a binding rule. Automated chat and AI examples may never contain clinical instructions (such as fasting, medication, or preparation steps) unless a clinician has explicitly approved the setup and wording. Clinical examples belong only where licensed clinical staff are the clear sender.

The same line can be right or forbidden depending on who sends it. *"Fast for six hours before your examination"* works well in a clinician-signed patient guide, yet is forbidden in an automated chat reply.

That rule came with a creative trade-off. Clinical moments are where calm expertise shows up most clearly. Moving chat examples to logistics (referrals, arrival times, booking) gives less dramatic examples, so we chose safety over stronger illustrations.

Three and a half months later, a review caught a live voice page still showing a clinical chat reply. An English translation pass had also carried over a retired voice test. Old examples spread across versions faster than written rules can catch them, so AI-readable guidelines need regular audits and automated checks that catch old mistakes if they creep back in.

## What we built

- **Single English source:** Website pages, plain-text AI files, and team packages all build from the same source. Change a rule once and every generated output updates on the next build.
- **Plain-text AI index:** Language models read clean text guides and binding rules directly instead of trying to read past web menus and page layout.
- **Colors and sizes as structured data:** Colors, typography, and spacing publish in one machine-readable file so product teams and AI tools look up exact values instead of guessing.
- **Versioned releases:** Version numbers let teams check they have the latest rules across pasteable writing briefs, ChatGPT tools, a Swedish language skill in Claude, and coding-agent setups.
- **Nordic governance split:** Group-wide rules (color, typography, logo, voice principles, accessibility, privacy) apply everywhere. Each country answers 13 local-language questions instead of reusing Swedish conventions for Norwegian or Danish.

## What changed

- Runs live as a versioned online service built in 2026 by directing AI coding agents, used by internal AI projects across different language models.
- Sweden's 13-question language layer, writing brief, and templates are live, with initial ChatGPT writing-brief checks passing.
- **Known limit:** Static writing briefs pasted into another tool do not update automatically when central rules change.
