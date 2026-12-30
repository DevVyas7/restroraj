import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import './homeVisuals.css';

const cycleStates = [
  { key: 'free', label: 'Free', note: 'Table 4 · Ready for guests' },
  { key: 'seated', label: 'Seated', note: 'Table 4 · Order taken (₹840)' },
  { key: 'ready', label: 'Food ready', note: 'Table 4 · Pick up from kitchen' },
  { key: 'bill', label: 'Bill printed', note: 'Table 4 · Waiting for payment' },
];

export function HeroTableFloor() {
  const reducedMotion = usePrefersReducedMotion();
  const [idx, setIdx] = useState(1);
  const [playing, setPlaying] = useState(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) setPlaying(false);
  }, [reducedMotion]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % cycleStates.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [playing]);

  const active = cycleStates[idx];

  const tables = [
    { id: 'T1', state: 'free', meta: 'Free' },
    { id: 'T2', state: 'seated', meta: '₹1,120' },
    { id: 'T3', state: 'ready', meta: 'Ready' },
    { id: 'T4', state: active.key, meta: active.label, highlight: true },
    { id: 'T5', state: 'bill', meta: 'Bill' },
    { id: 'T6', state: 'free', meta: 'Free' },
  ];

  return (
    <div className="hv-frame hv-frame--dark" aria-label="Sample dining room tables">
      <div className="hv-head hv-head--dark">
        <span className="hv-title-dark">Dining room · Sample</span>
        <button
          type="button"
          className="hv-pause"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause table preview' : 'Play table preview'}
        >
          {playing ? <Pause size={12} /> : <Play size={12} />}
          {playing ? 'Pause' : 'Play'}
        </button>
      </div>

      <div className="hv-floor-grid">
        {tables.map((t) => (
          <div
            key={t.id}
            className={`hv-table hv-table--${t.state} ${t.highlight ? 'is-spotlight' : ''}`}
          >
            <strong>{t.id}</strong>
            <span className="tabular-nums">{t.meta}</span>
          </div>
        ))}
      </div>

      <div className="hv-status-bar" role="status" aria-live="polite">
        <i className={`hv-dot hv-dot--${active.key}`} aria-hidden="true" />
        <span>{active.note}</span>
      </div>
    </div>
  );
}
