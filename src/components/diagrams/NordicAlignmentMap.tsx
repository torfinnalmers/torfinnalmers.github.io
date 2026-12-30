import { useState, type KeyboardEvent } from 'react';

interface AlignmentStage {
  id: string;
  step: string;
  label: string;
  subtitle: string;
  chipVariant: 'neutral' | 'auto' | 'clinical';
  glyph: '○' | '◇';
  toneLabel: string;
  whatWeSaw: string;
  turningPoint: string;
  carriedForward: string;
}

const STAGES: AlignmentStage[] = [
  {
    id: 'booking',
    step: '01',
    label: 'Booking bottleneck',
    subtitle: 'Entry point',
    chipVariant: 'neutral',
    glyph: '○',
    toneLabel: 'Starting signal',
    whatWeSaw: 'While leading design on the patient booking service, patients were struggling to get from finding the right care to booking an appointment.',
    turningPoint: 'Learned an external agency had been briefed for a visual website refresh without digital guidelines or a UX audit.',
    carriedForward: 'Offered to review the web project before styling locked in structural flaws.',
  },
  {
    id: 'audit',
    step: '02',
    label: '3-country web & IA audit',
    subtitle: 'UX, a11y & content',
    chipVariant: 'auto',
    glyph: '○',
    toneLabel: 'Structural audit',
    whatWeSaw: 'Conflicting clinical labels, fragmented navigation across specialties, inconsistent page structures, and zero shared strategy across SE, NO, and DK.',
    turningPoint: 'Presented evidence to marketing and communication heads, reframing a surface facelift into a Nordic web strategy and IA rebuild.',
    carriedForward: 'Shared navigation model and reusable page templates built directly with CMS front-end developers.',
  },
  {
    id: 'champion',
    step: '03',
    label: 'Peer champion (Norway)',
    subtitle: 'Local trust over mandate',
    chipVariant: 'clinical',
    glyph: '◇',
    toneLabel: 'Human turning point',
    whatWeSaw: 'Top-down templates stalled across semi-autonomous country teams even with executive backing.',
    turningPoint: 'Earned the trust of a respected local web lead in Norway who saw the value for their own market and backed the shared direction.',
    carriedForward: 'Country teams stopped tripling effort and aligned voluntarily around one standard.',
  },
  {
    id: 'forum',
    step: '04',
    label: 'Shared templates & forum',
    subtitle: 'SE · NO · DK standard',
    chipVariant: 'clinical',
    glyph: '◇',
    toneLabel: 'Operating rhythm',
    whatWeSaw: 'One-off cross-market negotiations had no durable home once the initial launch wrapped.',
    turningPoint: 'Established a recurring Nordic web forum where Sweden, Norway, and Denmark coordinate improvements together.',
    carriedForward: 'Patients cited the website noticeably less often as a problem in free-text quality survey replies.',
  },
  {
    id: 'platform',
    step: '05',
    label: 'Brand & platform strategy',
    subtitle: 'Compound outcome',
    chipVariant: 'clinical',
    glyph: '◇',
    toneLabel: 'Next systems',
    whatWeSaw: 'Template work exposed the need for C-level brand positioning and structured, AI-ready content beyond a legacy enterprise CMS.',
    turningPoint: 'Co-led 3-country C-level positioning interviews and explored a structured-content platform with technical leadership.',
    carriedForward: 'Even after the CMS migration paused, the structured-content model went straight into Patient Information and the AI-Readable Brand System.',
  },
];

export default function NordicAlignmentMap() {
  const [selectedIndex, setSelectedIndex] = useState<number>(2);
  const active = STAGES[selectedIndex] ?? STAGES[0];

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      next = (index + 1) % STAGES.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      next = (index - 1 + STAGES.length) % STAGES.length;
    } else if (e.key === 'Home') {
      next = 0;
    } else if (e.key === 'End') {
      next = STAGES.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    setSelectedIndex(next);
    document.getElementById(`nordic-tab-${STAGES[next].id}`)?.focus();
  }

  return (
    <section className="diagram-box" aria-labelledby="nordic-map-heading">
      <p className="eyebrow">Interactive architecture · String-pulling &amp; cross-market adoption</p>
      <h2 id="nordic-map-heading" className="diagram-heading">
        From a booking bottleneck to a three-country standard
      </h2>
      <p className="diagram-intro">
        Select any stage along the chain to inspect what we uncovered, what unlocked adoption across Sweden, Norway, and Denmark, and what carried forward.
      </p>

      <div className="fused-tabs fused-tabs--five" role="tablist" aria-label="Nordic alignment stages">
        {STAGES.map((stage, idx) => {
          const isSelected = idx === selectedIndex;
          return (
            <button
              key={stage.id}
              id={`nordic-tab-${stage.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="nordic-stage-panel"
              tabIndex={isSelected ? 0 : -1}
              className="fused-tab"
              onClick={() => setSelectedIndex(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
            >
              <span className="fused-tab-step mono">{stage.step}</span>
              <span className="fused-tab-label">{stage.label}</span>
              <span className="fused-tab-sub mono">{stage.subtitle}</span>
            </button>
          );
        })}
      </div>

      <div
        id="nordic-stage-panel"
        className="fused-panel"
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={`nordic-tab-${active.id}`}
      >
        <div className="gate-panel-header">
          <span className="eyebrow">Stage {active.step}</span>
          <span className={`gate-owner-chip gate-owner-chip--${active.chipVariant}`}>
            <span aria-hidden="true">{active.glyph}</span> {active.toneLabel}
          </span>
        </div>
        <h3 className="gate-panel-title">{active.label}</h3>
        <div className="diagram-three-col">
          <div>
            <p className="diagram-sublabel mono">What we saw</p>
            <p className="gate-panel-rule">{active.whatWeSaw}</p>
          </div>
          <div>
            <p className="diagram-sublabel mono">Turning point</p>
            <p className="gate-panel-rule">{active.turningPoint}</p>
          </div>
          <div>
            <p className="diagram-sublabel mono">What carried forward</p>
            <p className="gate-panel-failure">{active.carriedForward}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
