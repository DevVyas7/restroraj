import React, { useEffect, useRef, useState } from 'react';
import { BarChart3 } from 'lucide-react';
import './showcases.css';

const datasets = {
  today: {
    label: 'Today (Hourly)',
    kpis: [
      { label: 'Sales', value: '₹26,660' },
      { label: 'Bills Closed', value: '58' },
      { label: 'Avg. Bill', value: '₹460' },
      { label: 'Khata Added', value: '₹1,450' },
    ],
    bars: [
      { label: '11a', pct: 24, val: '₹2.1k' },
      { label: '1p', pct: 76, val: '₹5.8k' },
      { label: '3p', pct: 34, val: '₹2.6k' },
      { label: '5p', pct: 28, val: '₹2.1k' },
      { label: '7p', pct: 64, val: '₹4.9k' },
      { label: '9p', pct: 100, val: '₹6.9k' },
      { label: '10p', pct: 48, val: '₹2.2k' },
    ],
    payments: [
      { label: 'UPI', pct: 58, amount: '₹15,460' },
      { label: 'Cash', pct: 25, amount: '₹6,665' },
      { label: 'Card', pct: 12, amount: '₹3,085' },
      { label: 'Khata', pct: 5, amount: '₹1,450' },
    ],
  },
  week: {
    label: 'Last 7 Days',
    kpis: [
      { label: 'Total Sales', value: '₹1,98,400' },
      { label: 'Bills Closed', value: '412' },
      { label: 'Avg. Bill', value: '₹481' },
      { label: 'Pending Khata', value: '₹8,250' },
    ],
    bars: [
      { label: 'Mon', pct: 46, val: '₹18k' },
      { label: 'Tue', pct: 58, val: '₹23k' },
      { label: 'Wed', pct: 52, val: '₹20k' },
      { label: 'Thu', pct: 69, val: '₹27k' },
      { label: 'Fri', pct: 86, val: '₹34k' },
      { label: 'Sat', pct: 100, val: '₹40k' },
      { label: 'Sun', pct: 91, val: '₹36k' },
    ],
    payments: [
      { label: 'UPI', pct: 54, amount: '₹1,07,136' },
      { label: 'Cash', pct: 28, amount: '₹55,552' },
      { label: 'Card', pct: 13, amount: '₹25,792' },
      { label: 'Khata', pct: 5, amount: '₹9,920' },
    ],
  },
  month: {
    label: 'Last 30 Days',
    kpis: [
      { label: 'Total Sales', value: '₹8,12,600' },
      { label: 'Bills Closed', value: '1,684' },
      { label: 'Avg. Bill', value: '₹482' },
      { label: 'Khata Settled', value: '₹24,900' },
    ],
    bars: [
      { label: 'W1', pct: 74, val: '₹1.8L' },
      { label: 'W2', pct: 82, val: '₹2.0L' },
      { label: 'W3', pct: 94, val: '₹2.2L' },
      { label: 'W4', pct: 88, val: '₹2.1L' },
    ],
    payments: [
      { label: 'UPI', pct: 56, amount: '₹4,55,056' },
      { label: 'Cash', pct: 26, amount: '₹2,11,276' },
      { label: 'Card', pct: 14, amount: '₹1,13,764' },
      { label: 'Khata', pct: 4, amount: '₹32,504' },
    ],
  },
};

export function SalesReportsShowcase() {
  const [range, setRange] = useState('week');
  const [revealed, setRevealed] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const data = datasets[range];

  return (
    <div ref={ref} className="sc-shell" aria-label="Animated sales overview and reports">
      <div className="sc-topbar sc-topbar--light">
        <span className="sc-topbar__label sc-topbar__label--dark">
          <BarChart3 size={15} aria-hidden="true" />
          Sales Overview · {data.label}
        </span>

        <div className="range-tabs" role="tablist" aria-label="Report period">
          {[
            { id: 'today', label: 'Today' },
            { id: 'week', label: '7 Days' },
            { id: 'month', label: '30 Days' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={range === tab.id}
              className={`range-tab ${range === tab.id ? 'is-active' : ''}`}
              onClick={() => setRange(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="reports-body">
        <div className="reports-kpis">
          {data.kpis.map((k) => (
            <div key={k.label} className="reports-kpi">
              <span>{k.label}</span>
              <strong className="tabular-nums">{k.value}</strong>
            </div>
          ))}
        </div>

        <div className="reports-grid">
          <div className="reports-panel">
            <div className="sc-subhead">
              <span>Revenue Trend</span>
              <span className="sc-tag">Sample dummy data</span>
            </div>
            <div
              className="reports-bars"
              style={{ gridTemplateColumns: `repeat(${data.bars.length}, minmax(0, 1fr))` }}
            >
              {data.bars.map((b) => (
                <div key={b.label} className="reports-bar-col">
                  <span className="reports-bar-val tabular-nums">{b.val}</span>
                  <div className="reports-bar-track">
                    <div
                      className="reports-bar-fill"
                      style={{ height: revealed ? `${b.pct}%` : '4%' }}
                    />
                  </div>
                  <span className="reports-bar-lbl">{b.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="reports-panel">
            <div className="sc-subhead">
              <span>Payment Mix</span>
              <span className="sc-tag">By mode</span>
            </div>
            <div className="reports-splits">
              {data.payments.map((p) => (
                <div key={p.label} className="split-item">
                  <div className="split-item__meta">
                    <span>{p.label}</span>
                    <strong className="tabular-nums">{p.amount}</strong>
                  </div>
                  <div className="split-item__track">
                    <div
                      className="split-item__fill"
                      style={{ width: revealed ? `${p.pct}%` : '0%' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="sc-footer-note">
        Switch between Today, 7 Days, and 30 Days · Illustrative sample analytics
      </div>
    </div>
  );
}
