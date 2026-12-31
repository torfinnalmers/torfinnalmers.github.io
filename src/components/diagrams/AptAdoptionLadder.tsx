import { useState, type KeyboardEvent } from 'react';

interface AdoptionRung {
  id: string;
  step: string;
  label: string;
  metric: string;
  detail: string;
  signal: string;
}

const RUNGS: AdoptionRung[] = [
  {
    id: 'constraint',
    step: '01',
    label: '<50-minute APT format',
    metric: '0 extra meetings',
    detail: 'Every session is self-instructing and finishes inside existing recurring 50-minute workplace meetings (APT / arbetsplatsträff)—removing both calendar friction and external facilitator bottlenecks.',
    signal: 'Designed around clinical time instead of ideal workshop conditions.',
  },
  {
    id: 'pilot',
    step: '02',
    label: 'Live clinical pilot',
    metric: '~130 staff & managers',
    detail: 'Run directly inside working clinical teams. Tactile, structured exercises gave quieter staff equal room to surface daily friction and co-own shared norms.',
    signal: 'Unit managers reported more open team conversations and recommended the format to peers.',
  },
  {
    id: 'hr-pull',
    step: '03',
    label: 'Word-of-mouth to HR',
    metric: 'General training',
    detail: 'Without a central rollout campaign, a business-area manager reported results in other management forums. After managers from several units asked for the workshops, HR began folding them into general training.',
    signal: 'Organic internal pull replaced top-down mandates.',
  },
  {
    id: 'leadership',
    step: '04',
    label: 'Clinic leadership strategy',
    metric: 'Biannual all-hands',
    detail: 'A multi-specialty clinic invited us to adapt the format into a half-day all-hands session and advise their leadership team on patient experience and service quality priorities.',
    signal: 'Frontline tool earned a seat in clinic management planning.',
  },
];

export default function AptAdoptionLadder() {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const active = RUNGS[selectedIndex] ?? RUNGS[0];

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      next = (index + 1) % RUNGS.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      next = (index - 1 + RUNGS.length) % RUNGS.length;
    } else if (e.key === 'Home') {
      next = 0;
    } else if (e.key === 'End') {
      next = RUNGS.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    setSelectedIndex(next);
    document.getElementById(`apt-tab-${RUNGS[next].id}`)?.focus();
  }

  return (
    <section className="diagram-box" aria-labelledby="apt-diagram-heading">
      <h2 id="apt-diagram-heading" className="diagram-heading">
        How a 50-minute clinic format spread across Aleris
      </h2>
      <p className="diagram-intro">
        Why one-off talks stalled, why the 50-minute constraint made clinic workshops practical, and how word-of-mouth spread them.
      </p>

      <div className="slip-grid slip-grid--compact">
        <div className="semantic-slip semantic-slip--block">
          <p className="slip-label mono">
            <span aria-hidden="true">◇</span> Why lectures failed
          </p>
          <p className="slip-note">
            Lectures and presentations are one way and rely on facilitators. More generic or inspirational material is harder to connect to the everyday context. Less time for conversations between staff on topics that matter to them.
          </p>
        </div>
        <div className="semantic-slip semantic-slip--valid">
          <p className="slip-label mono">
            <span aria-hidden="true">○</span> The 50-minute APT rule
          </p>
          <p className="slip-note">
            A box of cards for teams to use in their regular 50-minute staff meetings (APT). No additional meeting and facilitated by themselves. The cards and the format make sure that everyone gets heard. The team's playbook is documented and displayed on the wall in the lunchroom.
          </p>
        </div>
      </div>

      <div className="fused-tabs fused-tabs--four" role="tablist" aria-label="Pull-based adoption ladder">
        {RUNGS.map((rung, idx) => {
          const isSelected = idx === selectedIndex;
          return (
            <button
              key={rung.id}
              id={`apt-tab-${rung.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="apt-rung-panel"
              tabIndex={isSelected ? 0 : -1}
              className="fused-tab"
              onClick={() => setSelectedIndex(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
            >
              <span className="fused-tab-step mono">{rung.step}</span>
              <span className="fused-tab-label">{rung.label}</span>
              <span className="gate-owner-chip gate-owner-chip--clinical">
                <span aria-hidden="true">◇</span> {rung.metric}
              </span>
            </button>
          );
        })}
      </div>

      <div
        id="apt-rung-panel"
        className="fused-panel"
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={`apt-tab-${active.id}`}
      >
        <div className="gate-panel-header">
          <span className="eyebrow">Step {active.step}</span>
          <span className="gate-owner-chip gate-owner-chip--clinical">
            <span aria-hidden="true">◇</span> {active.metric}
          </span>
        </div>
        <h3 className="gate-panel-title">{active.label}</h3>
        <div className="diagram-two-col">
          <div>
            <p className="diagram-sublabel mono">What happened</p>
            <p className="gate-panel-rule">{active.detail}</p>
          </div>
          <div>
            <p className="diagram-sublabel mono">Why it mattered</p>
            <p className="gate-panel-failure">{active.signal}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
