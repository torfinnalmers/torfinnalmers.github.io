import { useState, type KeyboardEvent } from 'react';

interface VisibilityZone {
  id: string;
  step: string;
  owner: string;
  ownerType: 'auto' | 'clinical';
  glyph: '○' | '◇';
  tag: string;
  owns: string;
  verification: string;
  hardStop: string;
}

const VISIBILITY_ZONES: VisibilityZone[] = [
  {
    id: 'designer-agent',
    step: '01',
    owner: 'Designer + coding agent',
    ownerType: 'auto',
    glyph: '○',
    tag: 'Visible behavior & schemas',
    owns: 'Pages, flows, copy, design tokens, closed content vocabularies, and document assembly rules—everything where a mistake can be caught by looking or running a behavioral test.',
    verification: 'Written 4-line brief, fail-first automated checks across 4 suites, per-suite ratcheting counts, and rendered desktop/mobile screenshot review.',
    hardStop: 'Agent prepares diffs and verification evidence, then stops. Never deploys on its own word and never modifies its own permissions.',
  },
  {
    id: 'platform-engineer',
    step: '02',
    owner: 'Named platform engineer',
    ownerType: 'clinical',
    glyph: '◇',
    tag: 'Foundation & security',
    owns: 'Hosting, infrastructure, authentication, access control, personal data handling, security code review, and formal production release pipelines.',
    verification: 'Code and security review ahead of launch, infrastructure sign-off, and manual release trigger.',
    hardStop: 'Silent access-control or security bugs look fine on screen until they fail—so accountability stays with software engineering.',
  },
  {
    id: 'clinician',
    step: '03',
    owner: 'Named clinician',
    ownerType: 'clinical',
    glyph: '◇',
    tag: 'Medical sign-off',
    owns: 'Clinical accuracy and patient safety on every published patient guide and health form.',
    verification: 'Reads and approves the complete patient-facing artifact (never isolated fields); fresh sign-off required whenever patient instructions change.',
    hardStop: 'Clinical judgment cannot be delegated to an agent, a designer, or a test suite.',
  },
];

export default function AiHarnessVisuals() {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const active = VISIBILITY_ZONES[selectedIndex] ?? VISIBILITY_ZONES[0];

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      next = (index + 1) % VISIBILITY_ZONES.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      next = (index - 1 + VISIBILITY_ZONES.length) % VISIBILITY_ZONES.length;
    } else if (e.key === 'Home') {
      next = 0;
    } else if (e.key === 'End') {
      next = VISIBILITY_ZONES.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    setSelectedIndex(next);
    document.getElementById(`vis-tab-${VISIBILITY_ZONES[next].id}`)?.focus();
  }

  return (
    <div className="harness-visuals">
      {/* 1. Empirical 142-Session Bar Chart (Flat earthy pigments, zero gradients/gridlines) */}
      <section className="diagram-box" aria-labelledby="sessions-chart-heading">
        <p className="eyebrow">Empirical measurement · 142 coding-agent sessions</p>
        <h2 id="sessions-chart-heading" className="diagram-heading">
          Longer structured openers cut turns by a third and halved corrections
        </h2>
        <div
          className="bar-chart"
          role="img"
          aria-label="Average turns per session: openers under 80 characters averaged 17.6 turns; openers over 800 characters averaged 11.7 turns with half the corrections."
        >
          <div className="bar-row">
            <div className="bar-meta">
              <span className="bar-label">Short opener (&lt;80 characters)</span>
              <span className="bar-value mono">
                <strong>17.6</strong> avg turns · baseline corrections
              </span>
            </div>
            <div className="bar-track">
              <div className="bar-fill bar-fill--baseline bar-w-100" />
            </div>
          </div>
          <div className="bar-row">
            <div className="bar-meta">
              <span className="bar-label">Structured 4-line brief (&gt;800 characters)</span>
              <span className="bar-value mono">
                <strong>11.7</strong> avg turns · ½ corrections
              </span>
            </div>
            <div className="bar-track">
              <div className="bar-fill bar-fill--improved bar-w-66" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. "active" vs "released" Silent-Failure Callout */}
      <section className="diagram-box" aria-labelledby="closed-vocab-heading">
        <p className="eyebrow">Root-cause fix · Closed publication vocabulary</p>
        <h2 id="closed-vocab-heading" className="diagram-heading">
          Why “active” vs. “released” became a shared schema check
        </h2>
        <div className="slip-grid">
          <div className="semantic-slip semantic-slip--block">
            <p className="slip-label mono">
              <span aria-hidden="true">◇</span> Before · Silent empty index
            </p>
            <p className="slip-quote">Forms used “active”. Guides used “released”.</p>
            <p className="slip-note">
              The publishing gate only recognized “active”. Two finished guides vanished with zero errors—an empty list looked like a working system.
            </p>
          </div>
          <div className="semantic-slip semantic-slip--valid">
            <p className="slip-label mono">
              <span aria-hidden="true">○</span> After · Closed vocabulary + fail-first test
            </p>
            <p className="slip-quote">Shared stages: draft | review | published</p>
            <p className="slip-note">
              Every document type shares one strict closed vocabulary. An unexamined status fails the build immediately—proven by planting a made-up status first.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Interactive Visibility Test Matrix */}
      <section className="diagram-box" aria-labelledby="visibility-matrix-heading">
        <p className="eyebrow">Interactive boundary matrix · The Visibility Test</p>
        <h2 id="visibility-matrix-heading" className="diagram-heading">
          Could I see the mistake? Three zones of accountability
        </h2>
        <p className="diagram-intro">
          Select each role to see what stays inside visible behavioral checks and what stays strictly with software engineers and clinicians.
        </p>

        <div className="fused-tabs fused-tabs--three" role="tablist" aria-label="Accountability zones">
          {VISIBILITY_ZONES.map((zone, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={zone.id}
                id={`vis-tab-${zone.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="visibility-panel"
                tabIndex={isSelected ? 0 : -1}
                className="fused-tab"
                onClick={() => setSelectedIndex(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
              >
                <span className="fused-tab-step mono">{zone.step}</span>
                <span className="fused-tab-label">{zone.owner}</span>
                <span className={`gate-owner-chip gate-owner-chip--${zone.ownerType}`}>
                  <span aria-hidden="true">{zone.glyph}</span> {zone.tag}
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="visibility-panel"
          className="fused-panel"
          role="tabpanel"
          tabIndex={0}
          aria-labelledby={`vis-tab-${active.id}`}
        >
          <div className="gate-panel-header">
            <span className="eyebrow">Zone {active.step}</span>
            <span className={`gate-owner-chip gate-owner-chip--${active.ownerType}`}>
              <span aria-hidden="true">{active.glyph}</span> {active.tag}
            </span>
          </div>
          <h3 className="gate-panel-title">{active.owner}</h3>
          <div className="diagram-three-col">
            <div>
              <p className="diagram-sublabel mono">Owns</p>
              <p className="gate-panel-rule">{active.owns}</p>
            </div>
            <div>
              <p className="diagram-sublabel mono">Verification</p>
              <p className="gate-panel-rule">{active.verification}</p>
            </div>
            <div>
              <p className="diagram-sublabel mono">Hard stop</p>
              <p className="gate-panel-failure">{active.hardStop}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
