import { useState, type KeyboardEvent } from 'react';

interface FanOutTarget {
  id: string;
  step: string;
  label: string;
  consumer: string;
  format: string;
  detail: string;
}

const FAN_OUT_TARGETS: FanOutTarget[] = [
  {
    id: 'human-web',
    step: '01',
    label: 'Human web guide',
    consumer: 'Colleagues & agencies',
    format: 'Structured HTML',
    detail: 'Searchable online guidelines covering voice, typography, color, imagery, and clinic templates—built from the same source as machine files.',
  },
  {
    id: 'tokens-data',
    step: '02',
    label: 'Tokens as data',
    consumer: 'Product & front-end teams',
    format: 'JSON & CSS variables',
    detail: 'Exact color values, contrast-verified pairs, spacing, and type scales compiled from one file so neither engineers nor coding agents guess hex codes.',
  },
  {
    id: 'ai-index',
    step: '03',
    label: 'Plain-text AI index',
    consumer: 'Internal LLMs & agents',
    format: 'Clean text manifest',
    detail: 'Points language models directly to binding rules and clean text pages without scraping navigation, layout chrome, or outdated PDFs.',
  },
  {
    id: 'local-packages',
    step: '04',
    label: 'Versioned packages',
    consumer: 'ChatGPT, Claude & local teams',
    format: 'Numbered releases + 13 local answers',
    detail: 'Shared Nordic rules stay in English; each market answers 13 structured local-language questions without borrowing Swedish rules for Norwegian or Danish.',
  },
];

export default function BrandFanOutDiagram() {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const active = FAN_OUT_TARGETS[selectedIndex] ?? FAN_OUT_TARGETS[0];

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      next = (index + 1) % FAN_OUT_TARGETS.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      next = (index - 1 + FAN_OUT_TARGETS.length) % FAN_OUT_TARGETS.length;
    } else if (e.key === 'Home') {
      next = 0;
    } else if (e.key === 'End') {
      next = FAN_OUT_TARGETS.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    setSelectedIndex(next);
    document.getElementById(`brand-tab-${FAN_OUT_TARGETS[next].id}`)?.focus();
  }

  return (
    <section className="diagram-box" aria-labelledby="brand-diagram-heading">
      <p className="eyebrow">Interactive architecture · Single source &amp; AI safety rule</p>
      <h2 id="brand-diagram-heading" className="diagram-heading">
        One English source, four outputs—and one sender-dependent rule
      </h2>
      <p className="diagram-intro">
        Select an output to see how one central source compiles for both humans and models. Below it sits the sharpest rule tension we found in practice.
      </p>

      <div className="fused-tabs fused-tabs--four" role="tablist" aria-label="Compiled brand system outputs">
        {FAN_OUT_TARGETS.map((target, idx) => {
          const isSelected = idx === selectedIndex;
          return (
            <button
              key={target.id}
              id={`brand-tab-${target.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="brand-fanout-panel"
              tabIndex={isSelected ? 0 : -1}
              className="fused-tab"
              onClick={() => setSelectedIndex(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
            >
              <span className="fused-tab-step mono">{target.step}</span>
              <span className="fused-tab-label">{target.label}</span>
              <span className="gate-owner-chip gate-owner-chip--auto">
                <span aria-hidden="true">○</span> {target.format}
              </span>
            </button>
          );
        })}
      </div>

      <div
        id="brand-fanout-panel"
        className="fused-panel"
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={`brand-tab-${active.id}`}
      >
        <div className="gate-panel-header">
          <span className="eyebrow">Output {active.step} · {active.consumer}</span>
          <span className="gate-owner-chip gate-owner-chip--auto">
            <span aria-hidden="true">○</span> {active.format}
          </span>
        </div>
        <h3 className="gate-panel-title">{active.label}</h3>
        <p className="gate-panel-rule">{active.detail}</p>
      </div>

      <div className="rule-comparison-block">
        <p className="diagram-sublabel mono">
          Sender-dependent correctness · “A human reads an example as an illustration. A model reads it as a template.”
        </p>
        <div className="slip-grid">
          <div className="semantic-slip semantic-slip--valid">
            <p className="slip-label mono">
              <span aria-hidden="true">○</span> Valid · Clinician-signed patient guide
            </p>
            <p className="slip-quote">“Fast for six hours before your examination.”</p>
            <p className="slip-note">
              Licensed clinical staff are the explicit sender; preparation instructions are clinically reviewed and approved.
            </p>
          </div>
          <div className="semantic-slip semantic-slip--block">
            <p className="slip-label mono">
              <span aria-hidden="true">◇</span> Forbidden · Automated chat reply
            </p>
            <p className="slip-quote">“Fast for six hours before your examination.”</p>
            <p className="slip-note">
              Uncontrolled chat examples must stay strictly on logistics (booking, arrival times, referrals) so models never imitate medical advice.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
