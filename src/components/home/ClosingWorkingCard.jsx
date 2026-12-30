import React, { useState } from 'react';
import './homeVisuals.css';

const bars = [
  { label: 'Opening', value: '3.0 kg', pct: 62, tone: 'neutral' },
  { label: 'Bought', value: '+2.0 kg', pct: 42, tone: 'teal' },
  { label: 'Used', value: '−3.2 kg', pct: 66, tone: 'teal' },
  { label: 'Expected', value: '1.8 kg', pct: 38, tone: 'muted' },
  { label: 'Counted', value: '1.4 kg', pct: 29, tone: 'sand' },
];

export function ClosingWorkingCard() {
  const [open, setOpen] = useState(true);

  return (
    <div className="hv-frame hv-working">
      <div className="hv-working__head">
        <div>
          <span className="hv-working__eyebrow">
            <i className="hv-dot hv-dot--sand" aria-hidden="true" />
            Found at tonight’s closing count
          </span>
          <h3>Paneer is 400 g short tonight</h3>
        </div>
        <button
          type="button"
          className="hv-working__toggle"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Hide the working' : 'Show the working'}
        </button>
      </div>

      {open && (
        <div className="hv-working__body">
          <div className="hv-waterfall" role="img" aria-label="Sample paneer closing count comparison chart">
            {bars.map((b) => (
              <div key={b.label} className="hv-wf-col">
                <span className="hv-wf-val tabular-nums">{b.value}</span>
                <div className="hv-wf-track">
                  <div
                    className={`hv-wf-bar hv-wf-bar--${b.tone}`}
                    style={{ height: `${b.pct}%` }}
                  />
                </div>
                <span className="hv-wf-lbl">{b.label}</span>
              </div>
            ))}
          </div>
          <p className="hv-working__note">
            Sample closing math — RestroRaj compares recipe usage against what your staff actually
            count.
          </p>
        </div>
      )}
    </div>
  );
}
