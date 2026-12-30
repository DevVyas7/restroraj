import React, { useEffect, useRef, useState } from 'react';
import { Moon } from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import './Step2Visuals.css';

const PAYMENT_BREAKDOWN = [
  { label: 'Cash', amount: '₹3,600', pct: 62, tone: 'teal' },
  { label: 'UPI', amount: '₹5,800', pct: 100, tone: 'green' },
  { label: 'Card', amount: '₹1,900', pct: 33, tone: 'blue' },
  { label: 'Khata', amount: '₹1,100', pct: 19, tone: 'orange' },
];

export function DaySummaryVisual() {
  const wrapRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [grown, setGrown] = useState(reducedMotion);
  const [shownTotal, setShownTotal] = useState(reducedMotion ? 12400 : 0);

  useEffect(() => {
    if (!grown || reducedMotion) {
      if (reducedMotion) setShownTotal(12400);
      return undefined;
    }
    let frameId;
    const duration = 700;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      setShownTotal(Math.round(12400 * p));
      if (p < 1) frameId = window.requestAnimationFrame(step);
    };
    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [grown, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) {
      setGrown(true);
      return undefined;
    }
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setGrown(true);
      return undefined;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setGrown(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [reducedMotion]);

  return (
    <figure
      ref={wrapRef}
      className="s2-figure"
      aria-label="Night check showing Day total ₹12,400 from Cash ₹3,600, UPI ₹5,800, Card ₹1,900, Khata ₹1,100, cash count short by ₹100, and blind stock count"
    >
      <div className="s2-shell">
        <div className="s2-topbar">
          <span className="s2-topbar__title s2-topbar__title--dark">
            <Moon size={15} aria-hidden="true" />
            <span>Night Check</span>
          </span>
          <span className="s2-khata-total tabular-nums">
            Day total: ₹{shownTotal.toLocaleString('en-IN')}
          </span>
        </div>

        <div className="s2-summary-body">
          <div className="s2-summary-main">
            <div className="s2-bars">
              {PAYMENT_BREAKDOWN.map((bar) => (
                <div key={bar.label} className="s2-bar-row">
                  <div className="s2-bar-row__head">
                    <span>{bar.label}</span>
                    <strong className="tabular-nums">{bar.amount}</strong>
                  </div>
                  <div className="s2-bar-track" aria-hidden="true">
                    <div
                      className={`s2-bar-fill s2-bar-fill--${bar.tone}`}
                      style={{ transform: `scaleX(${grown ? bar.pct / 100 : 0.05})` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="s2-night-stack">
            <div className="s2-night-check">
              <strong>Cash count</strong>
              <div className="s2-night-row">
                <span>Expected cash</span>
                <strong className="tabular-nums">₹3,600</strong>
              </div>
              <div className="s2-night-row">
                <span>Counted cash</span>
                <strong className="tabular-nums">₹3,500</strong>
              </div>
              <div className="s2-night-row s2-night-row--diff">
                <span>Short by</span>
                <strong className="tabular-nums">₹100</strong>
              </div>
            </div>

            <div className="s2-night-check">
              <strong>Blind stock count</strong>
              <div className="s2-night-row">
                <span>Paneer counted</span>
                <strong className="tabular-nums">1.8 kg</strong>
              </div>
              <div className="s2-night-row s2-night-row--diff">
                <span>Short</span>
                <strong className="tabular-nums">0.2 kg</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
