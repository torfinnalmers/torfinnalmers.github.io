---
title: "Patient Information & AI-Assisted Editorial Pipeline"
shortTitle: "Patient Information & AI Pipeline"
status: published
ndaChecked: true
order: 1
organization: "Aleris (~80 clinical units)"
period: "2023–2026"
role: "Principal Designer"
scope: "Consolidating 1,000+ local patient documents into one component-based source of truth and building guarded AI-assisted editorial software."
collaborators: "3-person content team, recruited doctors and nurses, clinic managers, platform engineer"
bottomLine: "Versioned, clinically approved patient guides and health forms ship weekly via persistent URLs and matching PDFs—guarded by six controls and 4,000+ automated tests."
summary: "Turned 1,000+ fragmented local patient documents across ~80 clinical units into a component-based source of truth with an AI-assisted editorial workflow where clinicians keep every clinical decision."
signals:
  - "Designing for AI"
  - "Human-in-the-loop"
  - "4,000+ Automated Tests"
  - "Component Content"
---

## The Surface Request

While working on Aleris's booking service and website strategy, I traced patient drop-offs and multi-channel dependencies straight into Aleris's patient information. On the surface it looked like a content cleanup task across thousands of local instructions and health forms.

## The Strings Followed & Root Cause

Looking across roughly 80 clinical units exposed an operational tangle:

- Almost no documents were shared, even within the same specialty or business area.
- Instructions lived as local Word files, PDFs, or inside electronic medical records—many inherited from earlier mergers.
- Clinical correctness was the only quality checked; readability, structure, and version control depended on individual staff diligence.
- Hard-to-read or inconsistent instructions drove no-shows, unprepared patients, and unnecessary phone calls—leaving staff stressed and worried patients unable to reach clinics for answers they already had.

A single source of truth was essential both for multi-channel patient touchpoints and as a prerequisite for personalized digital services. The root cause was the lack of a shared component architecture and a sustainable editorial operating model that respected clinicians' time.

## The Messy Middle & Trade-Offs

Instead of lab research, I recruited doctors and nurses who cared about sustainable information practices and co-designed the process by delivering on real clinical needs through interviews and iterations.

Two friction points forced meaningful redesigns:

- **Breaking our own pre-AI standardization habit:** Before AI, editorial capacity forced strict standardization across clinics so documents stayed maintainable. With AI and component variants, local clinical adjustments became cheap—yet our standardization reflex persisted until a clinic pushed back with valid clinical reasons to say no. That pushback led to controlled local variants with documented reasoning.
- **Tooling shifts org habits:** Embedding AI-assisted tools inside an existing operating model changes cross-department interdependencies—making cultural transformation the essential next phase.

## The System Built & Pragmatic Evidence

I initiated and led a team of three working with doctors and nurses to rewrite more than 1,000 documents into shared, reusable components.

On top of that structure, I designed a human-in-the-loop AI editorial loop and built the supporting software in 2026 by directing AI coding agents on top of an engineer-maintained platform:

1. **Intake & triage:** AI pulls in background material, assigns a work-order ID, compares against the existing corpus, suggests a path forward, and drafts a reply so I can immediately verify whether it understood the request.
2. **Guided production:** On my adjustment and go-ahead, AI drafts the updated document from established components and rules as a Word file with Track Changes on, packaged with a response draft for me to review and send.
3. **Full-artifact clinical sign-off:** After clinic iteration, the finalized Word file compiles into a versioned PDF and persistent live webpage (showing version history, tracked ownership, and downloadables). **Clinicians always read and approve the complete patient-facing product—never isolated data points.**

## What Changed

- **1,000+ patient documents** consolidated from ~80 units into one shared component architecture supporting documented local variants.
- **Weekly versioned cadence:** Approved patient guides and health forms ship every week to clinics and patients.
- **New exploration norm:** Building guarded working software to discover what is needed is now how Aleris's AI development group explores new services.
