import React, { useState } from 'react';
import { Hash, ShoppingBag, ArrowRight, RotateCcw } from 'lucide-react';
import '../showcases/showcases.css';
import './QSRTokenPreview.css';

const initialTokens = [
  { id: 't1', label: 'Token #101', mode: 'Counter', items: '2× Masala Dosa, 1× Filter Coffee', stage: 2 },
  { id: 't2', label: 'Token #102', mode: 'Counter', items: '1× Veg Burger Combo, 1× Fries', stage: 1 },
  { id: 't3', label: 'Table T4', mode: 'Takeaway', items: '1× Paneer Roll, 2× Cold Drink', stage: 0 },
];

const stageNames = ['Waiting', 'Preparing', 'Ready'];
const stageClasses = ['wait', 'prep', 'ready'];

export function QSRTokenPreview() {
  const [tokens, setTokens] = useState(initialTokens);
  const [filter, setFilter] = useState('all');

  const advanceNext = () => {
    setTokens((prev) => {
      const idx = prev.findIndex((t) => t.stage < 2);
      if (idx === -1) return initialTokens;
      return prev.map((t, i) => (i === idx ? { ...t, stage: t.stage + 1 } : t));
    });
  };

  const visible =
    filter === 'all' ? tokens : tokens.filter((t) => t.mode.toLowerCase() === filter);

  return (
    <div className="sc-shell" aria-label="Interactive QSR token and takeaway queue preview">
      <div className="sc-topbar sc-topbar--dark">
        <span className="sc-topbar__label">
          <Hash size={14} aria-hidden="true" />
          Counter Token Queue (Sample)
        </span>
        <div className="sc-topbar__controls">
          <button
            type="button"
            className="sc-ctrl-btn sc-ctrl-btn--dark sc-ctrl-btn--text"
            onClick={advanceNext}
          >
            Advance <ArrowRight size={11} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="sc-ctrl-btn sc-ctrl-btn--dark"
            onClick={() => setTokens(initialTokens)}
            aria-label="Reset sample token queue"
          >
            <RotateCcw size={12} />
          </button>
        </div>
      </div>

      <div className="qsr-prev-body">
        <div className="qsr-filter-bar" role="tablist" aria-label="Filter sample orders">
          {[
            { id: 'all', label: 'All (3)' },
            { id: 'counter', label: 'Counter Tokens' },
            { id: 'takeaway', label: 'Takeaway by Table' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              className={filter === tab.id ? 'is-active' : ''}
              onClick={() => setFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <ul className="qsr-token-list">
          {visible.map((item) => (
            <li key={item.id} className={`qsr-token-row qsr-token-row--${stageClasses[item.stage]}`}>
              <div className="qsr-token-main">
                <div className="qsr-token-head">
                  <strong className="tabular-nums">{item.label}</strong>
                  <span className="qsr-mode-chip">
                    {item.mode === 'Takeaway' && <ShoppingBag size={10} aria-hidden="true" />}
                    {item.mode}
                  </span>
                </div>
                <span className="qsr-token-items">{item.items}</span>
              </div>
              <span className={`qsr-stage-pill qsr-stage-pill--${stageClasses[item.stage]}`}>
                {stageNames[item.stage]}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="sc-footer-note">
        Illustrative preview · Sample token data · Not connected to a live backend
      </div>
    </div>
  );
}
