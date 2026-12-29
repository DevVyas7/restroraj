import React, { useEffect, useState } from 'react';
import {
  LayoutGrid,
  ChefHat,
  Receipt,
  Package,
  BarChart3,
  Wifi,
  Bell,
  Pause,
  Play,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import './showcases.css';

const frames = [
  {
    toast: 'QR order request · Table T7 (awaiting staff confirmation)',
    toastType: 'order',
    sales: 24680,
    activeTables: 5,
    kitchen: { waiting: 2, preparing: 3, ready: 1 },
    tables: [
      { id: 'T1', state: 'free', meta: 'Free' },
      { id: 'T2', state: 'busy', meta: '₹1,240' },
      { id: 'T3', state: 'kot', meta: 'KOT 14' },
      { id: 'T4', state: 'free', meta: 'Free' },
      { id: 'T5', state: 'busy', meta: '₹860' },
      { id: 'T6', state: 'bill', meta: 'Billed' },
      { id: 'T7', state: 'new', meta: 'QR Alert' },
      { id: 'T8', state: 'free', meta: 'Free' },
    ],
    feed: [
      { id: 'a1', text: 'T7 · QR order sent to helper for confirmation', time: 'Just now' },
      { id: 'a2', text: 'T3 · KOT #14 confirmed & sent to kitchen', time: '1m ago' },
      { id: 'a3', text: 'T6 · Bill ₹1,155 recorded (sample)', time: '3m ago' },
    ],
  },
  {
    toast: 'Staff confirmed T7 · KOT #16 sent to kitchen',
    toastType: 'kot',
    sales: 25420,
    activeTables: 6,
    kitchen: { waiting: 3, preparing: 3, ready: 1 },
    tables: [
      { id: 'T1', state: 'new', meta: 'Seating' },
      { id: 'T2', state: 'busy', meta: '₹1,240' },
      { id: 'T3', state: 'ready', meta: 'Ready' },
      { id: 'T4', state: 'free', meta: 'Free' },
      { id: 'T5', state: 'busy', meta: '₹860' },
      { id: 'T6', state: 'free', meta: 'Cleared' },
      { id: 'T7', state: 'kot', meta: 'KOT 16' },
      { id: 'T8', state: 'free', meta: 'Free' },
    ],
    feed: [
      { id: 'b1', text: 'T7 · Staff confirmed & sent KOT #16', time: 'Just now' },
      { id: 'b2', text: 'T3 · Dal Tadka marked Ready', time: '1m ago' },
      { id: 'b3', text: 'T1 · Guests seated (4 pax)', time: '2m ago' },
    ],
  },
  {
    toast: 'Bill #1049 recorded · UPI ₹1,240 (sample)',
    toastType: 'bill',
    sales: 26660,
    activeTables: 5,
    kitchen: { waiting: 1, preparing: 4, ready: 2 },
    tables: [
      { id: 'T1', state: 'kot', meta: 'KOT 17' },
      { id: 'T2', state: 'bill', meta: 'Recorded' },
      { id: 'T3', state: 'busy', meta: '₹980' },
      { id: 'T4', state: 'free', meta: 'Free' },
      { id: 'T5', state: 'ready', meta: 'Ready' },
      { id: 'T6', state: 'free', meta: 'Free' },
      { id: 'T7', state: 'kot', meta: 'KOT 16' },
      { id: 'T8', state: 'free', meta: 'Free' },
    ],
    feed: [
      { id: 'c1', text: 'T2 · Sample bill ₹1,240 marked UPI', time: 'Just now' },
      { id: 'c2', text: 'T5 · Masala Chaas ready at pass', time: '1m ago' },
      { id: 'c3', text: 'T1 · KOT #17 preparing', time: '2m ago' },
    ],
  },
];

export function HeroLivePOS() {
  const reducedMotion = usePrefersReducedMotion();
  const [frameIdx, setFrameIdx] = useState(0);
  const [playing, setPlaying] = useState(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setPlaying(false);
    }
  }, [reducedMotion]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % frames.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [playing]);

  const current = frames[frameIdx];

  return (
    <div className="sc-shell sc-shell--hero" aria-label="Animated RestroRaj POS dashboard preview">
      <div className="sc-topbar sc-topbar--dark">
        <div className="sc-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="sc-topbar__label">RestroRaj Counter · Live Floor</span>
        <div className="sc-topbar__controls">
          <span className="sc-live-badge">
            <i className={`sc-pulse-dot ${playing ? 'is-live' : ''}`} aria-hidden="true" />
            {playing ? 'Live' : 'Paused'}
          </span>
          <button
            type="button"
            className="sc-ctrl-btn sc-ctrl-btn--dark"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause live POS preview' : 'Play live POS preview'}
          >
            {playing ? <Pause size={12} /> : <Play size={12} />}
          </button>
        </div>
      </div>

      {/* Incoming order notification banner */}
      <div className="hero-toast" role="status" aria-live="polite" key={current.toast}>
        <span className={`hero-toast__icon hero-toast__icon--${current.toastType}`} aria-hidden="true">
          {current.toastType === 'bill' ? <CheckCircle2 size={14} /> : <Bell size={14} />}
        </span>
        <span className="hero-toast__text">{current.toast}</span>
        <span className="hero-toast__meta">
          <Wifi size={12} aria-hidden="true" />
          Synced
        </span>
      </div>

      <div className="hero-pos">
        <aside className="hero-pos__rail" aria-hidden="true">
          <div className="hero-pos__nav is-active">
            <LayoutGrid size={14} />
            <span>Floor</span>
          </div>
          <div className="hero-pos__nav">
            <ChefHat size={14} />
            <span>Kitchen</span>
          </div>
          <div className="hero-pos__nav">
            <Receipt size={14} />
            <span>Bills</span>
          </div>
          <div className="hero-pos__nav">
            <Package size={14} />
            <span>Stock</span>
          </div>
          <div className="hero-pos__nav">
            <BarChart3 size={14} />
            <span>Reports</span>
          </div>
        </aside>

        <div className="hero-pos__body">
          {/* KPI strip */}
          <div className="hero-pos__kpis">
            <div className="hero-kpi">
              <span>Today&apos;s Sales</span>
              <strong className="tabular-nums hero-num-swap" key={current.sales}>
                ₹{current.sales.toLocaleString('en-IN')}
              </strong>
            </div>
            <div className="hero-kpi">
              <span>Occupied</span>
              <strong className="tabular-nums">{current.activeTables} / 8</strong>
            </div>
            <div className="hero-kpi">
              <span>Kitchen Queue</span>
              <strong className="tabular-nums">
                {current.kitchen.waiting + current.kitchen.preparing} active
              </strong>
            </div>
          </div>

          <div className="hero-pos__grid">
            {/* Tables Floor */}
            <div className="hero-panel">
              <div className="sc-subhead">
                <span>Table Status</span>
                <span className="sc-tag">Sample data</span>
              </div>
              <div className="pos-tables">
                {current.tables.map((t) => (
                  <div key={t.id} className={`pos-tile pos-tile--${t.state}`}>
                    <strong>{t.id}</strong>
                    <span className="tabular-nums">{t.meta}</span>
                  </div>
                ))}
              </div>
              <div className="pos-legend">
                <span><i className="lg-dot lg-dot--free" />Free</span>
                <span><i className="lg-dot lg-dot--busy" />Running</span>
                <span><i className="lg-dot lg-dot--kot" />Kitchen</span>
                <span><i className="lg-dot lg-dot--bill" />Billed</span>
              </div>
            </div>

            {/* Kitchen & Activity */}
            <div className="hero-panel">
              <div className="sc-subhead">
                <span>Kitchen Status</span>
                <span className="sc-tag">KDS</span>
              </div>
              <div className="pos-kds-strip">
                <div className="pos-kds-pill">
                  <span>Wait</span>
                  <strong className="tabular-nums">{current.kitchen.waiting}</strong>
                </div>
                <div className="pos-kds-pill pos-kds-pill--prep">
                  <span>Prep</span>
                  <strong className="tabular-nums">{current.kitchen.preparing}</strong>
                </div>
                <div className="pos-kds-pill pos-kds-pill--ready">
                  <span>Ready</span>
                  <strong className="tabular-nums">{current.kitchen.ready}</strong>
                </div>
              </div>

              <div className="sc-subhead" style={{ marginTop: 12, marginBottom: 8 }}>
                <span>Order Activity</span>
              </div>
              <ul className="pos-feed">
                {current.feed.map((item, idx) => (
                  <li key={item.id} className={idx === 0 ? 'pos-feed__new' : ''}>
                    <span className="pos-feed__text">{item.text}</span>
                    <span className="pos-feed__time">
                      <Clock size={10} aria-hidden="true" />
                      {item.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="sc-footer-note">
        Illustrative live UI preview · Sample dummy data · Auto-advances every 3.2s
      </div>
    </div>
  );
}
