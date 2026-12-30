import React, { useEffect, useState } from 'react';
import {
  Smartphone,
  LayoutGrid,
  Printer,
  Flame,
  Receipt,
  CheckCircle2,
  Package,
  Pause,
  Play,
} from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import './film.css';

const moments = [
  { key: 'order', label: 'Order', icon: Smartphone },
  { key: 'screen', label: 'Screen', icon: LayoutGrid },
  { key: 'slip', label: 'Slip', icon: Printer },
  { key: 'cook', label: 'Cook', icon: Flame },
  { key: 'bill', label: 'Bill', icon: Receipt },
  { key: 'pay', label: 'Pay', icon: CheckCircle2 },
  { key: 'stock', label: 'Stock', icon: Package },
];

export function SevenMomentStory() {
  const reducedMotion = usePrefersReducedMotion();
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(!reducedMotion);
  const [payMode, setPayMode] = useState('UPI');

  useEffect(() => {
    if (reducedMotion) setPlaying(false);
  }, [reducedMotion]);

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % moments.length);
    }, 2400);
    return () => window.clearInterval(t);
  }, [playing]);

  const current = moments[idx].key;
  const pct = (idx / (moments.length - 1)) * 100;

  return (
    <div className="sm-wrap" aria-label="7-step animated meal order journey">
      {/* Top 7-node visual timeline */}
      <div className="sm-top">
        <div className="sm-track-wrap">
          <div className="sm-rail" aria-hidden="true">
            <div className="sm-rail__fill" style={{ width: `${pct}%` }} />
          </div>
          <div className="sm-nodes" role="tablist" aria-label="Order journey steps">
            {moments.map((m, i) => {
              const Icon = m.icon;
              return (
                <button
                  key={m.key}
                  type="button"
                  role="tab"
                  aria-selected={i === idx}
                  className={`sm-node ${i === idx ? 'is-active' : ''} ${i < idx ? 'is-done' : ''}`}
                  onClick={() => {
                    setPlaying(false);
                    setIdx(i);
                  }}
                >
                  <span className="sm-node__circle">
                    <Icon size={15} aria-hidden="true" />
                  </span>
                  <span className="sm-node__lbl">{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          className="sm-play-btn"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause story' : 'Play story'}
        >
          {playing ? <Pause size={13} /> : <Play size={13} />}
          {playing ? 'Pause' : 'Play'}
        </button>
      </div>

      {/* Main bold visual cinema stage */}
      <div className="sm-stage" key={current}>
        {current === 'order' && (
          <div className="sm-scene sm-scene--order">
            <div className="sc-order-bubble">
              <span className="sc-badge">TABLE 4</span>
              <strong>2× Paneer Butter Masala</strong>
              <strong>4× Butter Naan</strong>
              <span className="sc-amt tabular-nums">₹840</span>
            </div>
            <div className="sc-arrow-right" aria-hidden="true">→</div>
            <div className="sc-mini-device">
              <Smartphone size={44} strokeWidth={1.6} aria-hidden="true" />
              <span>Tapped in once</span>
            </div>
          </div>
        )}

        {current === 'screen' && (
          <div className="sm-scene sm-scene--floor">
            <div className="sc-floor-mini">
              <div className="sc-tbox">T1</div>
              <div className="sc-tbox sc-tbox--busy">T2</div>
              <div className="sc-tbox">T3</div>
              <div className="sc-tbox sc-tbox--pop">
                <strong>T4</strong>
                <span className="tabular-nums">₹840</span>
              </div>
              <div className="sc-tbox">T5</div>
              <div className="sc-tbox">T6</div>
            </div>
            <span className="sc-scene-label">Appears on the counter screen</span>
          </div>
        )}

        {current === 'slip' && (
          <div className="sm-scene sm-scene--printer">
            <div className="sc-printer-slot" aria-hidden="true" />
            <div className="sc-paper-slip">
              <strong className="sc-slip-title">KITCHEN SLIP</strong>
              <span>Table 4</span>
              <hr />
              <p>2× Paneer Butter Masala</p>
              <p>4× Butter Naan</p>
            </div>
          </div>
        )}

        {current === 'cook' && (
          <div className="sm-scene sm-scene--cook">
            <span className="sc-cook-icon">
              <Flame size={34} aria-hidden="true" />
            </span>
            <strong>Cooking Table 4</strong>
            <div className="sc-cook-track" aria-hidden="true">
              <div className="sc-cook-fill" />
            </div>
            <span className="sc-ready-badge">Almost ready ✓</span>
          </div>
        )}

        {current === 'bill' && (
          <div className="sm-scene sm-scene--bill">
            <div className="sc-receipt">
              <strong>RESTRORAJ · SAMPLE</strong>
              <span>Table 4</span>
              <hr />
              <div><span>2× Paneer B.M.</span><span className="tabular-nums">₹560</span></div>
              <div><span>4× Butter Naan</span><span className="tabular-nums">₹240</span></div>
              <div><span>CGST + SGST</span><span className="tabular-nums">₹40</span></div>
              <div className="sc-rec-total"><span>Total</span><span className="tabular-nums">₹840</span></div>
            </div>
          </div>
        )}

        {current === 'pay' && (
          <div className="sm-scene sm-scene--pay">
            <div className="sc-pay-row" role="radiogroup" aria-label="Choose sample payment mode">
              {['UPI', 'Cash', 'Card'].map((m) => (
                <button
                  key={m}
                  type="button"
                  role="radio"
                  aria-checked={payMode === m}
                  className={payMode === m ? 'is-active' : ''}
                  onClick={() => { setPlaying(false); setPayMode(m); }}
                >
                  {m}
                </button>
              ))}
            </div>
            <div className="sc-paid-stamp">
              <CheckCircle2 size={28} aria-hidden="true" />
              <strong className="tabular-nums">₹840 PAID · {payMode}</strong>
            </div>
          </div>
        )}

        {current === 'stock' && (
          <div className="sm-scene sm-scene--stock">
            <div className="sc-stock-bar">
              <div><strong>Paneer</strong><span className="tabular-nums">2.2 → 1.8 kg</span></div>
              <div className="sc-bar-bg"><i className="sc-bar-drop sc-bar-drop--p" /></div>
            </div>
            <div className="sc-stock-bar">
              <div><strong>Butter</strong><span className="tabular-nums">1.4 → 1.2 kg</span></div>
              <div className="sc-bar-bg"><i className="sc-bar-drop sc-bar-drop--b" /></div>
            </div>
            <div className="sc-stock-bar">
              <div><strong>Flour / Atta</strong><span className="tabular-nums">8.5 → 8.0 kg</span></div>
              <div className="sc-bar-bg"><i className="sc-bar-drop sc-bar-drop--a" /></div>
            </div>
            <span className="sc-scene-label">Stock goes down by recipe</span>
          </div>
        )}
      </div>

      <div className="sm-foot">
        <span>Table 4 · 2 Paneer Butter Masala, 4 Naan · ₹840</span>
      </div>
    </div>
  );
}
