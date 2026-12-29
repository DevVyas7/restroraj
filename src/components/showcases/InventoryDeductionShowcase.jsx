import React, { useState } from 'react';
import { Package, AlertTriangle, RotateCcw, ArrowRight } from 'lucide-react';
import './showcases.css';

const baseStock = [
  { name: 'Paneer (Fresh)', unit: 'kg', start: 4.2, deduct: 0.4, max: 6.0, lowAt: 2.0 },
  { name: 'Butter', unit: 'kg', start: 2.1, deduct: 0.25, max: 4.0, lowAt: 1.5 },
  { name: 'Atta / Refined Flour', unit: 'kg', start: 8.5, deduct: 0.5, max: 12.0, lowAt: 4.0 },
  { name: 'Tomato Makhani Gravy', unit: 'L', start: 2.2, deduct: 0.6, max: 5.0, lowAt: 1.8 },
];

export function InventoryDeductionShowcase() {
  const [batches, setBatches] = useState(1);

  const simulateOrder = () => {
    setBatches((b) => (b >= 3 ? 0 : b + 1));
  };

  return (
    <div className="sc-shell" aria-label="Animated recipe inventory deduction interface">
      <div className="sc-topbar sc-topbar--light">
        <span className="sc-topbar__label sc-topbar__label--dark">
          <Package size={14} aria-hidden="true" />
          Stock &amp; Recipe Preview (Simulated)
        </span>
        <div className="sc-topbar__controls">
          <button
            type="button"
            className="sc-ctrl-btn sc-ctrl-btn--text"
            onClick={simulateOrder}
          >
            Simulate Order <ArrowRight size={11} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="sc-ctrl-btn"
            onClick={() => setBatches(0)}
            aria-label="Reset stock quantities"
          >
            <RotateCcw size={12} />
          </button>
        </div>
      </div>

      <div className="inv-body">
        <div className="inv-trigger-bar">
          <span>
            Orders deducted: <strong className="tabular-nums">{batches}×</strong> (2× Paneer Tikka
            Masala + 4× Butter Naan)
          </span>
          <span className="sc-tag">Recipe linked</span>
        </div>

        <div className="inv-list">
          {baseStock.map((item) => {
            const current = Math.max(0.2, +(item.start - item.deduct * batches).toFixed(2));
            const pct = Math.min(100, Math.round((current / item.max) * 100));
            const isLow = current <= item.lowAt;
            return (
              <div key={item.name} className="inv-row">
                <div className="inv-row__head">
                  <div className="inv-row__name">
                    <strong>{item.name}</strong>
                    {isLow && (
                      <span className="inv-low-pill">
                        <AlertTriangle size={11} aria-hidden="true" /> Low stock
                      </span>
                    )}
                  </div>
                  <div className="inv-row__qty tabular-nums">
                    <span className="inv-qty-prev">{item.start.toFixed(1)}</span>
                    {batches > 0 && (
                      <>
                        <span className="inv-qty-delta">
                          −{(item.deduct * batches).toFixed(2)}
                        </span>
                        <strong>
                          {current.toFixed(2)} {item.unit}
                        </strong>
                      </>
                    )}
                    {batches === 0 && (
                      <strong>
                        {item.start.toFixed(2)} {item.unit}
                      </strong>
                    )}
                  </div>
                </div>
                <div className="inv-bar">
                  <div
                    className={`inv-bar__fill ${isLow ? 'is-low' : ''}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="sc-footer-note">
        Simulated recipe deduction · Click &ldquo;Simulate Order&rdquo; · Sample ingredients &amp; thresholds
      </div>
    </div>
  );
}
