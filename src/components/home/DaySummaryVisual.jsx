import React, { useEffect, useRef, useState } from 'react';
import { Moon } from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import './Step2Visuals.css';

const PAYMENT_BREAKDOWN = [
  { label: 'Cash', amount: '₹3,600', value: 3600, color: '#0F5C5C' },
  { label: 'UPI', amount: '₹5,800', value: 5800, color: '#12752A' },
  { label: 'Card', amount: '₹1,900', value: 1900, color: '#1D5A96' },
  { label: 'Khata', amount: '₹1,100', value: 1100, color: '#B5743C' },
];

const TOTAL_DAY = 12400;
const RADIUS = 42;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function DaySummaryVisual() {
  const wrapRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [inView, setInView] = useState(false);
  const [checked, setChecked] = useState(reducedMotion);
  const [userTouched, setUserTouched] = useState(false);
  const playedOnceRef = useRef(reducedMotion);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setChecked(true);
      return undefined;
    }
    if (!inView || userTouched || playedOnceRef.current) return undefined;
    playedOnceRef.current = true;

    const timer = window.setTimeout(() => {
      setChecked(true);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [inView, userTouched, reducedMotion]);

  const handleCheck = () => {
    setUserTouched(true);
    setChecked(true);
  };

  let runningOffset = 0;

  return (
    <figure
      ref={wrapRef}
      className="s2-figure"
      aria-label="Closing time check showing Today ₹12,400 donut chart, cash drawer check (Expected ₹3,600, Counted ₹3,500, ₹100 short), and blind paneer stock count (1.8 kg counted, 0.2 kg short)"
    >
      <div className="s2-shell">
        <div className="s2-topbar">
          <span className="s2-topbar__title s2-topbar__title--dark">
            <Moon size={15} aria-hidden="true" />
            <span>Night Check</span>
          </span>
        </div>

        <div className="nc-body">
          <div className="nc-top-grid">
            {/* LEFT: Today ₹12,400 + Donut Chart */}
            <div className="nc-left">
              <div className="nc-section-head">
                <span className="nc-section-label">Today</span>
                <strong className="nc-today-total tabular-nums">₹12,400</strong>
              </div>

              <div className="nc-donut-wrap">
                <svg
                  className="nc-donut-svg"
                  viewBox="0 0 120 120"
                  role="img"
                  aria-label="Donut chart of Today ₹12,400: Cash ₹3,600, UPI ₹5,800, Card ₹1,900, Khata ₹1,100"
                >
                  <circle
                    cx="60"
                    cy="60"
                    r={RADIUS}
                    fill="none"
                    stroke="#E6ECEC"
                    strokeWidth="16"
                  />
                  <g transform="rotate(-90 60 60)">
                    {PAYMENT_BREAKDOWN.map((seg) => {
                      const segLen = (seg.value / TOTAL_DAY) * CIRCUMFERENCE;
                      const dashOffset = -runningOffset;
                      runningOffset += segLen;
                      return (
                        <circle
                          key={seg.label}
                          cx="60"
                          cy="60"
                          r={RADIUS}
                          fill="none"
                          stroke={seg.color}
                          strokeWidth="16"
                          strokeDasharray={`${segLen} ${CIRCUMFERENCE - segLen}`}
                          strokeDashoffset={dashOffset}
                        />
                      );
                    })}
                  </g>
                  <text x="60" y="57" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#101A1A">
                    ₹12,400
                  </text>
                  <text x="60" y="70" textAnchor="middle" fontSize="8" fontWeight="600" fill="#4F5E5E">
                    Total
                  </text>
                </svg>

                <ul className="nc-legend">
                  {PAYMENT_BREAKDOWN.map((seg) => (
                    <li key={seg.label} className="nc-legend__item">
                      <span className="nc-legend__left">
                        <span
                          className="nc-legend__dot"
                          style={{ backgroundColor: seg.color }}
                          aria-hidden="true"
                        />
                        <span>{seg.label}</span>
                      </span>
                      <strong className="tabular-nums">{seg.amount}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* RIGHT: Count the drawer */}
            <div className="nc-right">
              <strong className="nc-panel-title">Count the drawer</strong>

              <div className="nc-drawer-art" aria-hidden="true">
                <svg viewBox="0 0 180 74" className="nc-drawer-svg">
                  <rect x="6" y="6" width="168" height="54" rx="8" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.8" />
                  <rect x="14" y="13" width="46" height="34" rx="4" fill="#E9F2F1" stroke="#B8C8C8" strokeWidth="1" />
                  <rect x="18" y="18" width="38" height="22" rx="2" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1" />
                  <line x1="22" y1="24" x2="52" y2="24" stroke="#0F5C5C" strokeWidth="1.4" />
                  <line x1="22" y1="29" x2="46" y2="29" stroke="#0F5C5C" strokeWidth="1.4" />

                  <rect x="67" y="13" width="46" height="34" rx="4" fill="#EEF8F0" stroke="#B8C8C8" strokeWidth="1" />
                  <rect x="71" y="18" width="38" height="22" rx="2" fill="#DCFCE7" stroke="#12752A" strokeWidth="1" />
                  <line x1="75" y1="24" x2="105" y2="24" stroke="#12752A" strokeWidth="1.4" />
                  <line x1="75" y1="29" x2="99" y2="29" stroke="#12752A" strokeWidth="1.4" />

                  <rect x="120" y="13" width="46" height="34" rx="4" fill="#FAF2EA" stroke="#B8C8C8" strokeWidth="1" />
                  <rect x="124" y="18" width="38" height="22" rx="2" fill="#F4E7DA" stroke="#B5743C" strokeWidth="1" />
                  <line x1="128" y1="24" x2="158" y2="24" stroke="#B5743C" strokeWidth="1.4" />
                  <line x1="128" y1="29" x2="150" y2="29" stroke="#B5743C" strokeWidth="1.4" />

                  <rect x="66" y="60" width="48" height="7" rx="3.5" fill="#0F5C5C" />
                </svg>
              </div>

              {!checked ? (
                <div className="nc-drawer-pending">
                  <div className="nc-drawer-row">
                    <span>Counted notes</span>
                    <strong className="tabular-nums">₹3,500</strong>
                  </div>
                  <button type="button" className="nc-check-btn" onClick={handleCheck}>
                    Check my count
                  </button>
                </div>
              ) : (
                <div className="nc-drawer-result" aria-live="polite">
                  <div className="nc-drawer-row">
                    <span>Expected</span>
                    <strong className="tabular-nums">₹3,600</strong>
                  </div>
                  <div className="nc-drawer-row">
                    <span>Counted</span>
                    <strong className="tabular-nums">₹3,500</strong>
                  </div>
                  <div className="nc-short-badge tabular-nums">₹100 short</div>
                </div>
              )}
            </div>
          </div>

          {/* BELOW: Blind stock count */}
          <div className="nc-stock">
            <div className="nc-stock__left">
              <div className="nc-paneer-tub" aria-hidden="true">
                <svg viewBox="0 0 56 48" className="nc-paneer-svg">
                  <rect x="6" y="8" width="44" height="4" rx="2" fill="#0F5C5C" />
                  <path
                    d="M10 12 H46 L43 42 C42.8 43.5 41.6 44 40 44 H16 C14.4 44 13.2 43.5 13 42 Z"
                    fill="#FFFFFF"
                    stroke="#0F5C5C"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M12.2 19 H43.8 L41.5 41.5 H14.5 Z"
                    fill="#D5E6E5"
                  />
                  <line x1="18" y1="24" x2="26" y2="24" stroke="#0F5C5C" strokeWidth="1.2" />
                  <line x1="18" y1="30" x2="24" y2="30" stroke="#0F5C5C" strokeWidth="1.2" />
                  <line x1="18" y1="36" x2="25" y2="36" stroke="#0F5C5C" strokeWidth="1.2" />
                </svg>
              </div>
              <div>
                <strong className="nc-stock__title">Blind stock count</strong>
                <span className="nc-stock__sub tabular-nums">Paneer counted: 1.8 kg</span>
              </div>
            </div>

            {checked && (
              <span className="nc-stock-short tabular-nums" aria-live="polite">
                0.2 kg short
              </span>
            )}
          </div>
        </div>
      </div>
    </figure>
  );
}
