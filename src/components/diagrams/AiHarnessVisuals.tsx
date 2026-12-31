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
    tag: 'Visible behavior & content',
    owns: 'Pages, user flows, copy, visual design tokens, allowed document stages, and publishing rules—everything where a mistake can be caught by looking or running a check.',
    verification: 'A clear written brief upfront, automated checks proven to catch real mistakes (and blocked from being quietly deleted), plus inspecting finished desktop and mobile pages before anything ships.',
    hardStop: 'The agent prepares changes and test results for review; it has no access to publish live or change its own permissions.',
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

export function SessionsBarChart() {
  return (
    <section className="diagram-box" aria-labelledby="sessions-chart-heading">
      <h3 id="sessions-chart-heading" className="diagram-heading">
        Sessions opened with a long message took fewer rounds and corrections
      </h3>
      <div
        className="bar-chart"
        role="img"
        aria-label="Comparison of opening message length and session rounds: sessions opened with a single line under 80 characters averaged 17.6 rounds; sessions opened with a longer message over 800 characters averaged 11.7 rounds with about half as many corrections."
      >
        <div className="bar-row">
          <div className="bar-meta">
            <span className="bar-label">Short opening message (&lt;80 characters)</span>
            <span className="bar-value mono">
              <strong>17.6</strong> avg rounds · baseline corrections
            </span>
          </div>
          <div className="bar-track">
            <div className="bar-fill bar-fill--baseline bar-w-100" />
          </div>
        </div>
        <div className="bar-row">
          <div className="bar-meta">
            <span className="bar-label">Long opening message (&gt;800 characters)</span>
            <span className="bar-value mono">
              <strong>11.7</strong> avg rounds · ½ corrections
            </span>
          </div>
          <div className="bar-track">
            <div className="bar-fill bar-fill--improved bar-w-66" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function ClosedVocabCallout() {
  return (
    <section className="diagram-box" aria-labelledby="closed-vocab-heading">
      <h3 id="closed-vocab-heading" className="diagram-heading">
        Catching mismatched status names before publishing
      </h3>
      <div className="slip-grid">
        <div className="semantic-slip semantic-slip--block">
          <p className="slip-label mono">
            <span aria-hidden="true">◇</span> Before · Silent empty index
          </p>
          <p className="slip-quote">Forms used “active”. Guides used “released”.</p>
          <p className="slip-note">
            The publishing tool only looked for “active”. Two finished guides vanished with no error message—an empty list looked like a working site.
          </p>
        </div>
        <div className="semantic-slip semantic-slip--valid">
          <p className="slip-label mono">
            <span aria-hidden="true">○</span> After · Fixed stages + proven check
          </p>
          <p className="slip-quote">Shared stages: draft | review | published</p>
          <p className="slip-note">
            Every document type shares the same three allowed stages. Any unrecognized status stops the build immediately—proven by planting a made-up status first.
          </p>
        </div>
      </div>
    </section>
  );
}

export function VisibilityTestMatrix() {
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
    <section className="diagram-box" aria-labelledby="visibility-matrix-heading">
      <h3 id="visibility-matrix-heading" className="diagram-heading">
        Could I see the mistake? Three zones of accountability
      </h3>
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
        <h4 className="gate-panel-title">{active.owner}</h4>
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
  );
}

export default VisibilityTestMatrix;
