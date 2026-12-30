import React, { useEffect, useRef, useState } from 'react';
import { Monitor, Smartphone } from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import './HeroTablesVisual.css';

const CYCLE_STATES = [
  { key: 'free', label: 'Free', amount: 'Open' },
  { key: 'running', label: 'Running', amount: '₹840' },
  { key: 'ready', label: 'Food ready', amount: '₹840' },
  { key: 'bill', label: 'Bill printed', amount: '₹840' },
  { key: 'help', label: 'Help called', amount: 'Waiter' },
  { key: 'reserved', label: 'Reserved', amount: '8:00 PM' },
];

export function HeroTablesVisual() {
  const wrapRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [idx, setIdx] = useState(1);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % CYCLE_STATES.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [inView, reducedMotion]);

  const liveState = CYCLE_STATES[idx];

  const tables = [
    { id: 'T1', state: 'free', label: 'Free', sub: 'Open' },
    { id: 'T2', state: 'running', label: 'Running', sub: '₹1,120' },
    { id: 'T3', state: 'ready', label: 'Food ready', sub: 'Pick up' },
    { id: 'T4', state: liveState.key, label: liveState.label, sub: liveState.amount, spotlight: true },
    { id: 'T5', state: 'bill', label: 'Bill printed', sub: '₹640' },
    { id: 'T6', state: 'help', label: 'Help called', sub: 'Guest call' },
    { id: 'T7', state: 'reserved', label: 'Reserved', sub: '8:30 PM' },
    { id: 'T8', state: 'running', label: 'Running', sub: '₹490' },
    { id: 'T9', state: 'free', label: 'Free', sub: 'Open' },
    { id: 'T10', state: 'ready', label: 'Food ready', sub: 'Pick up' },
    { id: 'T11', state: 'bill', label: 'Bill printed', sub: '₹1,450' },
    { id: 'T12', state: 'free', label: 'Free', sub: 'Open' },
  ];

  return (
    <figure
      ref={wrapRef}
      className="htv-figure"
      aria-label="RestroRaj desktop tables screen with 12 tables across six states and an overlapping phone view"
    >
      <div className="htv-stage">
        {/* Desktop Window */}
        <div className="htv-desktop">
          <div className="htv-win-bar">
            <span className="htv-win-title">
              <Monitor size={14} aria-hidden="true" />
              <span>RestroRaj · Dining Room (12 Tables)</span>
            </span>
          </div>

          <div className="htv-grid">
            {tables.map((t) => (
              <div
                key={t.id}
                className={`htv-tile htv-tile--${t.state} ${t.spotlight ? 'is-spotlight' : ''}`}
              >
                <div className="htv-tile__top">
                  <strong>{t.id}</strong>
                  <span className="htv-tile__sub tabular-nums">{t.sub}</span>
                </div>
                <span className="htv-state-badge">
                  <i className={`htv-dot htv-dot--${t.state}`} aria-hidden="true" />
                  {t.label}
                </span>
              </div>
            ))}
          </div>

          <div className="htv-legend" aria-hidden="true">
            <span><i className="htv-dot htv-dot--free" />Free</span>
            <span><i className="htv-dot htv-dot--running" />Running</span>
            <span><i className="htv-dot htv-dot--ready" />Food ready</span>
            <span><i className="htv-dot htv-dot--bill" />Bill printed</span>
            <span><i className="htv-dot htv-dot--help" />Help called</span>
            <span><i className="htv-dot htv-dot--reserved" />Reserved</span>
          </div>
        </div>

        {/* Waiter Phone View (beside grid on wide screens, below on smaller screens) */}
        <div className="htv-phone" aria-label="Phone view showing live Table 4 update">
          <div className="htv-phone__bar">
            <Smartphone size={13} aria-hidden="true" />
            <span>Waiter Phone</span>
          </div>
          <div className="htv-phone__body">
            <div className={`htv-phone__card htv-phone__card--${liveState.key}`} role="status" aria-live="polite">
              <div className="htv-phone__row">
                <strong>Table 4</strong>
              </div>
              <span className="htv-state-badge">
                <i className={`htv-dot htv-dot--${liveState.key}`} aria-hidden="true" />
                {liveState.label}
              </span>
            </div>
            <div className="htv-phone__mini">
              <span>Table 3</span>
              <span>Food ready</span>
            </div>
            <div className="htv-phone__mini">
              <span>Table 6</span>
              <span>Help called</span>
            </div>
          </div>
        </div>
        {/* Slim Mobile Alert Bar (< 600px only, replaces Waiter Phone) */}
        <div className="htv-mobile-alert" role="status" aria-live="polite">
          <Smartphone size={14} aria-hidden="true" />
          <i className={`htv-dot htv-dot--${liveState.key}`} aria-hidden="true" />
          <span>Waiter: Table 4, {liveState.label.toLowerCase()}</span>
        </div>
      </div>
    </figure>
  );
}
