import React, { useEffect, useRef, useState } from 'react';
import {
  Wifi,
  WifiOff,
  RefreshCw,
  CheckCircle2,
  Printer,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import './showcases.css';

const phases = [
  {
    key: 'online',
    label: 'Internet active',
    badge: 'Online · Synced',
    badgeTone: 'ok',
    desc: 'Counter, kitchen, and cloud records remain synced while online.',
    pending: 0,
    bills: [{ id: 'INV-1041', meta: 'Table T1 · UPI (sample)', amt: '₹780', state: 'Synced' }],
    progress: 100,
  },
  {
    key: 'lost',
    label: 'Connection lost',
    badge: 'Offline Detected',
    badgeTone: 'warn',
    desc: 'Internet drops during service. RestroRaj continues operating on the counter device.',
    pending: 0,
    bills: [{ id: 'INV-1041', meta: 'Table T1 · UPI (sample)', amt: '₹780', state: 'Synced' }],
    progress: 100,
  },
  {
    key: 'offline-billing',
    label: 'Billing continues offline',
    badge: 'Billing Active (Offline)',
    badgeTone: 'warn',
    desc: 'Staff continue taking orders and billing without waiting for the internet.',
    pending: 1,
    bills: [
      { id: 'INV-1042', meta: 'Table T4 · Cash', amt: '₹940', state: 'Saved locally' },
      { id: 'INV-1041', meta: 'Table T1 · UPI (sample)', amt: '₹780', state: 'Synced' },
    ],
    progress: 0,
  },
  {
    key: 'queueing',
    label: 'Pending changes queue',
    badge: '3 Pending Locally',
    badgeTone: 'warn',
    desc: 'New offline records remain held in a local device queue until connectivity returns.',
    pending: 3,
    bills: [
      { id: 'INV-1044', meta: 'Table T2 · Dine-in', amt: '₹1,420', state: 'Queued' },
      { id: 'INV-1043', meta: 'Takeaway #19', amt: '₹380', state: 'Queued' },
      { id: 'INV-1042', meta: 'Table T4 · Cash', amt: '₹940', state: 'Queued' },
    ],
    progress: 0,
  },
  {
    key: 'reconnecting',
    label: 'Internet reconnects',
    badge: 'Syncing Pending Items…',
    badgeTone: 'teal',
    desc: 'Connection returns and pending offline records begin syncing back.',
    pending: 1,
    bills: [
      { id: 'INV-1044', meta: 'Table T2 · Dine-in', amt: '₹1,420', state: 'Syncing…' },
      { id: 'INV-1043', meta: 'Takeaway #19', amt: '₹380', state: 'Synced' },
      { id: 'INV-1042', meta: 'Table T4 · Cash', amt: '₹940', state: 'Synced' },
    ],
    progress: 68,
  },
  {
    key: 'synced',
    label: 'Sync complete',
    badge: 'All Synced · 0 Pending',
    badgeTone: 'ok',
    desc: 'Illustrative final state after pending local records finish syncing.',
    pending: 0,
    bills: [
      { id: 'INV-1044', meta: 'Table T2 · Dine-in', amt: '₹1,420', state: 'Synced' },
      { id: 'INV-1043', meta: 'Takeaway #19', amt: '₹380', state: 'Synced' },
      { id: 'INV-1042', meta: 'Table T4 · Cash', amt: '₹940', state: 'Synced' },
    ],
    progress: 100,
  },
];

export function OfflineSyncShowcase() {
  const reducedMotion = usePrefersReducedMotion();
  const [phaseIdx, setPhaseIdx] = useState(3);
  const [playing, setPlaying] = useState(false);
  const containerRef = useRef(null);

  // Auto-play only when visible on screen
  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setPlaying(true);
        else setPlaying(false);
      },
      { threshold: 0.3 }
    );
    obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setPhaseIdx((prev) => (prev + 1) % phases.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [playing]);

  const current = phases[phaseIdx];
  const isOffline = ['lost', 'offline-billing', 'queueing'].includes(current.key);

  return (
    <div ref={containerRef} className="sc-shell" aria-label="Interactive offline billing animation">
      <div className="sc-topbar sc-topbar--light">
        <span className={`sc-status-pill sc-status-pill--${current.badgeTone}`}>
          {isOffline ? (
            <WifiOff size={13} aria-hidden="true" />
          ) : current.key === 'reconnecting' ? (
            <RefreshCw size={13} className="sc-spin-once" aria-hidden="true" />
          ) : (
            <Wifi size={13} aria-hidden="true" />
          )}
          {current.badge}
        </span>

        <div className="sc-topbar__controls">
          <button
            type="button"
            className="sc-ctrl-btn"
            onClick={() => setPhaseIdx(0)}
            aria-label="Restart offline billing sequence"
          >
            <RotateCcw size={12} />
          </button>
          <button
            type="button"
            className="sc-ctrl-btn"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause offline billing animation' : 'Play offline billing animation'}
          >
            {playing ? <Pause size={12} /> : <Play size={12} />}
          </button>
        </div>
      </div>

      <div className="offline-stage">
        {/* 6-step state timeline pills */}
        <div className="offline-timeline" role="tablist" aria-label="Connectivity states">
          {phases.map((p, idx) => (
            <button
              key={p.key}
              type="button"
              role="tab"
              aria-selected={idx === phaseIdx}
              className={`offline-dot-step ${idx === phaseIdx ? 'is-active' : ''} ${idx < phaseIdx ? 'is-past' : ''}`}
              onClick={() => {
                setPlaying(false);
                setPhaseIdx(idx);
              }}
            >
              <span className="tabular-nums">{idx + 1}</span>
              <span>{p.label}</span>
            </button>
          ))}
        </div>

        {/* Status banner */}
        <div className={`offline-alert offline-alert--${current.badgeTone}`} key={current.key}>
          <div className="offline-alert__left">
            <Printer size={18} aria-hidden="true" />
            <div>
              <strong>{current.label}</strong>
              <p>{current.desc}</p>
            </div>
          </div>
          <div className="offline-alert__queue">
            <span>Pending</span>
            <strong className="tabular-nums">{current.pending}</strong>
          </div>
        </div>

        {/* Sync progress line */}
        <div className="sync-bar" aria-hidden="true">
          <div
            className={`sync-bar__fill sync-bar__fill--${current.badgeTone}`}
            style={{ width: `${current.progress}%` }}
          />
        </div>

        {/* Bill queue rows */}
        <div className="offline-rows">
          {current.bills.map((b) => (
            <div key={b.id} className="offline-row">
              <div>
                <strong className="tabular-nums">{b.id}</strong>
                <span>{b.meta}</span>
              </div>
              <div className="offline-row__right">
                <strong className="tabular-nums">{b.amt}</strong>
                <span className={`offline-row__state ${b.state === 'Synced' ? 'is-synced' : ''}`}>
                  {b.state === 'Synced' && <CheckCircle2 size={11} aria-hidden="true" />}
                  {b.state}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="sc-footer-note">
        Simulated connectivity sequence · Click steps 1–6 · Sample dummy queue data
      </div>
    </div>
  );
}
