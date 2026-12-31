---
title: "Patient information and an AI-assisted editorial workflow"
shortTitle: "Patient information & AI workflow"
status: published
ndaChecked: true
order: 1
organization: "Aleris Sweden"
period: "2023–present"
role: "Principal Designer"
scope: "Reusable content blocks across ~80 clinical units, plus AI-assisted editorial software."
collaborators: "3-person content team, recruited doctors and nurses, clinic managers, platform engineer"
bottomLine: "Versioned, clinically approved patient guides and health forms ship continuously via persistent URLs and matching PDFs—guarded by six controls and 4,000+ automated tests."
summary: "Turned 1,000+ local patient documents across ~80 clinical units into reusable content blocks. Added an AI-assisted editorial workflow where clinicians keep every clinical decision."
---

## How it started

While working on Aleris's booking service and website strategy, I saw how closely both depended on Aleris's patient information. On the surface it looked like a content cleanup task across more than 1,000 local instructions and health forms.

## Root cause

Looking across roughly 80 clinical units exposed an operational tangle:

- Almost no documents were shared, even within the same specialty or business area.
- Instructions lived as local Word files, PDFs, or inside electronic medical records—many inherited from earlier mergers.
- Only clinical correctness was checked. Readability, structure, and version control depended on individual staff.

The root cause was the lack of reusable content blocks and a sustainable editorial process that respected clinicians' time.

## Constraints and trade-offs

Instead of running lab research, I recruited doctors and nurses who cared about better patient information. We co-designed the process through interviews and iterations on real clinical guides.

Two friction points forced meaningful redesigns:

- **Breaking our own pre-AI standardization habit:** Before AI, editorial capacity forced strict standardization across clinics so documents stayed maintainable. With AI and reusable blocks, local clinical adjustments became cheap—yet our standardization reflex persisted until a clinic pushed back with valid clinical reasons to say no. That pushback led to controlled local variants with documented reasoning.
- **Tooling shifts org habits:** Embedding AI-assisted tools inside an existing operating model changes how departments depend on each other, which makes cultural work the next step.

## What we built

I initiated and led a team of three working with doctors and nurses to rewrite more than 1,000 documents into shared, reusable content blocks.

In 2026, I designed an AI-assisted editorial workflow on top of that structure and built the supporting software by directing AI coding agents, hosted on an engineer-maintained platform:

1. **Intake and triage:** AI gathers background material, assigns a work-order ID, and checks the request against existing guides. It then proposes a path forward and drafts a reply so I can verify it understood the request.
2. **Guided production:** Once I adjust and approve the plan, AI drafts the updated guide from shared content blocks and rules as a Word file with Track Changes on. It also drafts a reply for me to review and send.
3. **Full-artifact clinical sign-off:** After clinic review, the Word file compiles into a versioned PDF and a persistent live webpage with version history and tracked ownership. **Clinicians always read and approve the complete patient-facing guide, never isolated fields.**

## What changed

- **1,000+ patient documents** consolidated from ~80 units into reusable content blocks supporting documented local variants.
- **Continuous versioned releases:** Approved patient guides and health forms ship continuously to clinics and patients.
- **New exploration norm:** Building guarded working software to discover what is needed is now how Aleris's AI development group explores new services.
