import { useState } from 'react';

export interface SafetyGate {
  id: string;
  step: string;
  label: string;
  owner: 'Automated Check' | 'Human / Clinical Gate';
  rule: string;
  failureModePrevented: string;
}

const SAFETY_GATES: SafetyGate[] = [
  {
    id: 'content-integrity',
    step: '01',
    label: 'Content Integrity',
    owner: 'Automated Check',
    rule: 'Documents with missing or duplicate components, or broken cross-references between questions, fail build and cannot be generated.',
    failureModePrevented: 'Broken patient forms or missing preparation steps silently reaching a clinic.',
  },
  {
    id: 'status-gating',
    step: '02',
    label: 'Closed Status Gate',
    owner: 'Automated Check',
    rule: 'Only explicit shared stages (draft, review, published) are accepted; drafts and unknown statuses never publish.',
    failureModePrevented: 'Silent publishing gaps like mismatched agent terms ("active" vs "released").',
  },
  {
    id: 'tiered-approval',
    step: '03',
    label: 'Tiered Clinical Approval',
    owner: 'Human / Clinical Gate',
    rule: 'A named clinician approves each version. Wording/layout edits may carry prior approval forward; changes to what the patient does require fresh sign-off.',
    failureModePrevented: 'Unapproved changes to medical preparation instructions slipping out as minor edits.',
  },
  {
    id: 'change-notes',
    step: '04',
    label: 'Mandatory Change Notes',
    owner: 'Automated Check',
    rule: 'A Word proof of an updated version cannot be generated without an explicit list of what changed.',
    failureModePrevented: 'Clinicians forced to diff long patient guides manually without knowing what changed.',
  },
  {
    id: 'ratcheting-tests',
    step: '05',
    label: '4,000+ Tests (Per-Suite Guard)',
    owner: 'Automated Check',
    rule: 'Over 4,000 automated tests across four suites run before upload. Any failure or drop in any suite count blocks the upload.',
    failureModePrevented: 'Coding agents deleting tests or silently dropping a test suite to force a green build.',
  },
  {
    id: 'separated-release',
    step: '06',
    label: 'Manual Production Release',
    owner: 'Human / Clinical Gate',
    rule: 'Uploading verified changes to the shared repository never pushes live automatically. A human explicitly triggers release.',
    failureModePrevented: 'Unintended live updates bypassing final human release judgment.',
  },
];

export default function SafetyGatesDiagram() {
  const [selectedId, setSelectedId] = useState<string>(SAFETY_GATES[0].id);
  const active = SAFETY_GATES.find((g) => g.id === selectedId) ?? SAFETY_GATES[0];

  return (
    <section className="diagram-box" aria-labelledby="safety-gates-heading">
      <p className="eyebrow">Interactive Architecture · NDA-Safe Schematic</p>
      <h3 id="safety-gates-heading" style={{ marginTop: 0 }}>
        Six Controls Between an Edit and a Patient
      </h3>
      <p style={{ marginTop: 0 }}>
        Select a gate to inspect the rule and the exact failure mode it prevents. The software never makes clinical decisions or grants medical approval.
      </p>

      <div className="gate-buttons" role="group" aria-label="Safety controls">
        {SAFETY_GATES.map((gate) => {
          const isSelected = gate.id === active.id;
          return (
            <button
              key={gate.id}
              type="button"
              className="gate-button"
              aria-pressed={isSelected}
              onClick={() => setSelectedId(gate.id)}
            >
              <div>
                <strong>{gate.step}</strong> · {gate.label}
              </div>
            </button>
          );
        })}
      </div>

      <div className="gate-panel" role="region" aria-live="polite" aria-label={`Details for ${active.label}`}>
        <p className="eyebrow" style={{ marginBottom: '0.25rem' }}>
          Gate {active.step} · {active.owner}
        </p>
        <h4 style={{ margin: '0 0 0.5rem' }}>{active.label}</h4>
        <p style={{ margin: '0 0 0.5rem' }}>
          <strong>Rule:</strong> {active.rule}
        </p>
        <p style={{ margin: 0 }}>
          <strong>Failure mode prevented:</strong> {active.failureModePrevented}
        </p>
      </div>
    </section>
  );
}
