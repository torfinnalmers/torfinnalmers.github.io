import { useState, type KeyboardEvent } from 'react';

export interface SafetyGate {
  id: string;
  step: string;
  label: string;
  ownerType: 'auto' | 'clinical';
  tabOwnerLabel: string;
  ownerLabel: string;
  rule: string;
  failureModePrevented: string;
}

const SAFETY_GATES: SafetyGate[] = [
  {
    id: 'content-integrity',
    step: '01',
    label: 'Content integrity',
    ownerType: 'auto',
    tabOwnerLabel: 'Automated',
    ownerLabel: 'Automated check',
    rule: 'Guides with missing or duplicate content blocks, or broken cross-references between questions, stop the build and cannot be generated.',
    failureModePrevented: 'Broken patient forms or missing preparation steps silently reaching a clinic.',
  },
  {
    id: 'status-gating',
    step: '02',
    label: 'Closed status gate',
    ownerType: 'auto',
    tabOwnerLabel: 'Automated',
    ownerLabel: 'Automated check',
    rule: 'Only three agreed stages (draft, review, published) are accepted; drafts and unrecognized statuses never publish.',
    failureModePrevented: 'Silent publishing gaps when a guide uses a status name the publishing tool does not recognize (such as "released" instead of "active").',
  },
  {
    id: 'tiered-approval',
    step: '03',
    label: 'Tiered clinical approval',
    ownerType: 'clinical',
    tabOwnerLabel: 'Clinical',
    ownerLabel: 'Clinical sign-off',
    rule: 'A named clinician approves each version. Wording/layout edits may carry prior approval forward; changes to what the patient does require fresh sign-off.',
    failureModePrevented: 'Unapproved changes to medical preparation instructions slipping out as minor edits.',
  },
  {
    id: 'change-notes',
    step: '04',
    label: 'Mandatory change notes',
    ownerType: 'auto',
    tabOwnerLabel: 'Automated',
    ownerLabel: 'Automated check',
    rule: 'A Word proof of an updated version cannot be generated without an explicit list of what changed.',
    failureModePrevented: 'Clinicians forced to compare long patient guides line by line without knowing what changed.',
  },
  {
    id: 'ratcheting-tests',
    step: '05',
    label: '4,000+ automated tests',
    ownerType: 'auto',
    tabOwnerLabel: 'Automated',
    ownerLabel: 'Automated check',
    rule: 'Over 4,000 automated tests run before any update can be uploaded. If any test fails—or if a group of tests shrinks—the upload is blocked.',
    failureModePrevented: 'Coding agents quietly deleting tests to force a passing build.',
  },
  {
    id: 'separated-release',
    step: '06',
    label: 'Manual production release',
    ownerType: 'clinical',
    tabOwnerLabel: 'Human release',
    ownerLabel: 'Human release gate',
    rule: 'Uploading verified changes to the shared repository never pushes live automatically. A human explicitly triggers release.',
    failureModePrevented: 'Unintended live updates bypassing final human release judgment.',
  },
];

export default function SafetyGatesDiagram() {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const active = SAFETY_GATES[selectedIndex] ?? SAFETY_GATES[0];

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      next = (index + 1) % SAFETY_GATES.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      next = (index - 1 + SAFETY_GATES.length) % SAFETY_GATES.length;
    } else if (e.key === 'Home') {
      next = 0;
    } else if (e.key === 'End') {
      next = SAFETY_GATES.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    setSelectedIndex(next);
    document.getElementById(`safety-tab-${SAFETY_GATES[next].id}`)?.focus();
  }

  return (
    <section className="diagram-box" aria-labelledby="safety-gates-heading">
      <h2 id="safety-gates-heading" className="diagram-heading">
        Six controls between an edit and a patient
      </h2>
      <p className="diagram-intro">
        Select a gate (or use arrow keys) to inspect the rule and the exact failure mode it prevents. The software never makes clinical decisions or grants medical approval.
      </p>

      <div className="fused-tabs" role="tablist" aria-label="Safety controls">
        {SAFETY_GATES.map((gate, idx) => {
          const isSelected = idx === selectedIndex;
          const glyph = gate.ownerType === 'auto' ? '○' : '◇';
          return (
            <button
              key={gate.id}
              id={`safety-tab-${gate.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="safety-gate-panel"
              tabIndex={isSelected ? 0 : -1}
              className="fused-tab"
              onClick={() => setSelectedIndex(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
            >
              <span className="fused-tab-step mono">{gate.step}</span>
              <span className="fused-tab-label">{gate.label}</span>
              <span className={`gate-owner-chip gate-owner-chip--${gate.ownerType}`}>
                <span aria-hidden="true">{glyph}</span> {gate.tabOwnerLabel}
              </span>
            </button>
          );
        })}
      </div>

      <div
        id="safety-gate-panel"
        className="fused-panel"
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={`safety-tab-${active.id}`}
      >
        <div className="gate-panel-header">
          <span className="eyebrow">Gate {active.step}</span>
          <span className={`gate-owner-chip gate-owner-chip--${active.ownerType}`}>
            <span aria-hidden="true">{active.ownerType === 'auto' ? '○' : '◇'}</span> {active.ownerLabel}
          </span>
        </div>
        <h3 className="gate-panel-title">{active.label}</h3>
        <div className="diagram-two-col">
          <div>
            <p className="diagram-sublabel mono">Rule enforced</p>
            <p className="gate-panel-rule">{active.rule}</p>
          </div>
          <div>
            <p className="diagram-sublabel mono">Failure mode prevented</p>
            <p className="gate-panel-failure">{active.failureModePrevented}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
