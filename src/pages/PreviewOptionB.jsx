import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Pause, ArrowRight } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import './PreviewDemos.css';

const CHARACTER_STEPS = [
  {
    key: 'guest',
    role: '1. Guest',
    quote: '“Table 4: 2 Paneer Tikka & 4 Naan please!”',
    sub: 'Scans the table QR in their phone browser (no app to install).',
  },
  {
    key: 'waiter',
    role: '2. Waiter Raju',
    quote: '“I checked the table and tapped OK ✓”',
    sub: 'Staff confirm every QR order first before the kitchen starts cooking.',
  },
  {
    key: 'chef',
    role: '3. Chef Sita',
    quote: '“Got Slip #4 on my screen. Cooking now!”',
    sub: 'Kitchen sees colour-coded waiting time and alerts Raju when ready.',
  },
  {
    key: 'owner',
    role: '4. Owner',
    quote: '“₹840 paid! Paneer stock & Khata updated.”',
    sub: 'Owner sees all bills, counted cash, and every branch from 1 login.',
  },
];

export function PreviewOptionB() {
  const reduced = usePrefersReducedMotion();
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(!reduced);

  useEffect(() => {
    document.title = 'Demo Option B: Characters & Storyboards | RestroRaj';
  }, []);

  useEffect(() => {
    if (!playing) return undefined;
    const t = window.setInterval(() => setIdx((i) => (i + 1) % CHARACTER_STEPS.length), 2500);
    return () => window.clearInterval(t);
  }, [playing]);

  const active = CHARACTER_STEPS[idx];

  return (
    <div className="pv-page">
      {/* Preview Switcher Banner */}
      <div className="pv-banner">
        <div className="container pv-banner__inner">
          <span>
            <strong>Option B Demo:</strong> Illustrated Character Storyboards (Current website unchanged)
          </span>
          <div className="pv-banner__links">
            <Link to="/preview-option-ac" className="pv-switch-btn">
              Compare Option A + C <ArrowRight size={14} />
            </Link>
            <Link to="/" className="pv-back-link">Back to Live Site</Link>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="pv-head">
            <span className="eyebrow">Option B Visual Concept</span>
            <h1>4 People, 1 Connected App.</h1>
            <p>Characters and speech bubbles show how RestroRaj works without reading technical words.</p>
          </div>

          {/* Interactive 4-Character Storyboard */}
          <div className="pv-stage-card">
            <div className="pv-stage-top">
              <span className="pv-pill">SAMPLE DATA · Table 4 · ₹840</span>
              <button
                type="button"
                className="pv-play-btn"
                onClick={() => setPlaying((p) => !p)}
              >
                {playing ? <Pause size={13} /> : <Play size={13} />}
                <span>{playing ? 'Pause' : 'Play'}</span>
              </button>
            </div>

            <div className="pv-chars-grid">
              {CHARACTER_STEPS.map((c, i) => (
                <button
                  key={c.key}
                  type="button"
                  className={`pv-char-card ${idx === i ? 'is-active' : ''}`}
                  onClick={() => { setPlaying(false); setIdx(i); }}
                >
                  {/* Custom Flat Character SVG */}
                  <div className="pv-char-art">
                    <svg viewBox="0 0 120 110" className="pv-char-svg" aria-hidden="true">
                      {/* Speech Bubble */}
                      <rect x="8" y="6" width="104" height="22" rx="11" fill="#FBFCFC" stroke="#9ADBD5" strokeWidth="1.5" />
                      <text x="60" y="20" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F5C5C">
                        {i === 0 && 'Scan QR Menu!'}
                        {i === 1 && 'Confirmed OK ✓'}
                        {i === 2 && 'Slip #4 Ready!'}
                        {i === 3 && 'Cash Matched ✓'}
                      </text>

                      {/* Character Body & Accessories */}
                      {c.key === 'guest' && (
                        <g>
                          <circle cx="60" cy="48" r="12" fill="#9ADBD5" />
                          <path d="M36 90 C36 68 84 68 84 90 Z" fill="#157272" />
                          {/* Phone in hand */}
                          <rect x="74" y="58" width="14" height="24" rx="3" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="1.5" />
                          <rect x="24" y="90" width="72" height="8" rx="4" fill="#FBFCFC" />
                        </g>
                      )}

                      {c.key === 'waiter' && (
                        <g>
                          <circle cx="60" cy="48" r="12" fill="#9ADBD5" />
                          <path d="M36 94 C36 68 84 68 84 94 Z" fill="#0F5C5C" />
                          <polygon points="54,65 60,68 54,71" fill="#FBFCFC" />
                          <polygon points="66,65 60,68 66,71" fill="#FBFCFC" />
                          {/* Order Tablet */}
                          <rect x="74" y="64" width="18" height="22" rx="3" fill="#12752A" stroke="#FBFCFC" strokeWidth="1.5" />
                          <text x="83" y="78" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FBFCFC">✓</text>
                        </g>
                      )}

                      {c.key === 'chef' && (
                        <g>
                          <path d="M44 40 C36 40 36 28 46 28 C50 20 70 20 74 28 C84 28 84 40 76 40 Z" fill="#FBFCFC" />
                          <circle cx="60" cy="52" r="11" fill="#9ADBD5" />
                          <path d="M36 94 C36 70 84 70 84 94 Z" fill="#FBFCFC" />
                          <path d="M84 74 H110 C110 86 102 90 97 90 C92 90 84 86 84 74 Z" fill="#A84300" />
                        </g>
                      )}

                      {c.key === 'owner' && (
                        <g>
                          <circle cx="60" cy="48" r="12" fill="#9ADBD5" />
                          <path d="M36 90 C36 68 84 68 84 90 Z" fill="#0A4343" stroke="#9ADBD5" strokeWidth="1.5" />
                          {/* Laptop */}
                          <rect x="36" y="76" width="48" height="22" rx="3" fill="#0F5C5C" stroke="#FBFCFC" strokeWidth="1.5" />
                          <text x="60" y="90" textAnchor="middle" fontSize="8" fontWeight="700" fill="#9ADBD5">₹840 ✓</text>
                        </g>
                      )}
                    </svg>
                  </div>
                  <strong>{c.role}</strong>
                </button>
              ))}
            </div>

            <div className="pv-quote-box">
              <strong>{active.role}: {active.quote}</strong>
              <p>{active.sub}</p>
            </div>
          </div>

          {/* 2 Practical Rule Comics */}
          <div className="pv-two-col">
            <div className="pv-rule-card">
              <div className="pv-rule-art">
                <svg viewBox="0 0 280 110" className="pv-rule-svg" aria-hidden="true">
                  <circle cx="48" cy="44" r="14" fill="#9ADBD5" />
                  <path d="M24 88 C24 64 72 64 72 88 Z" fill="#157272" />
                  <text x="48" y="102" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FBFCFC">Guest</text>

                  <text x="92" y="64" textAnchor="middle" fontSize="14" fontWeight="700" fill="#9ADBD5">→</text>

                  <circle cx="140" cy="44" r="14" fill="#9ADBD5" />
                  <path d="M116 88 C116 64 164 64 164 88 Z" fill="#0F5C5C" />
                  <rect x="120" y="14" width="40" height="16" rx="8" fill="#12752A" />
                  <text x="140" y="25" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FBFCFC">OK ✓</text>
                  <text x="140" y="102" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FBFCFC">Waiter</text>

                  <text x="188" y="64" textAnchor="middle" fontSize="14" fontWeight="700" fill="#9ADBD5">→</text>

                  <path d="M218 32 C210 32 210 22 220 22 C224 14 240 14 244 22 C254 22 254 32 246 32 Z" fill="#FBFCFC" />
                  <circle cx="232" cy="46" r="12" fill="#9ADBD5" />
                  <path d="M208 88 C208 66 256 66 256 88 Z" fill="#FBFCFC" />
                  <text x="232" y="102" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FBFCFC">Chef</text>
                </svg>
              </div>
              <h3>Waiter checks QR orders first</h3>
              <p>Nothing reaches the kitchen stove by mistake. Your waiter confirms every phone order first.</p>
            </div>

            <div className="pv-rule-card">
              <div className="pv-rule-art">
                <svg viewBox="0 0 280 110" className="pv-rule-svg" aria-hidden="true">
                  <rect x="20" y="16" width="108" height="78" rx="8" fill="#FBFCFC" />
                  <circle cx="74" cy="40" r="11" fill="#0F5C5C" />
                  <text x="74" y="64" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#101A1A">Waiter</text>
                  <rect x="34" y="70" width="80" height="16" rx="8" fill="#12752A" />
                  <text x="74" y="81" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#FBFCFC">Takes Orders ✓</text>

                  <rect x="152" y="16" width="108" height="78" rx="8" fill="#0A4343" stroke="#9ADBD5" strokeWidth="1.5" />
                  <text x="206" y="45" textAnchor="middle" fontSize="14">🔒</text>
                  <text x="206" y="64" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FBFCFC">Daily Sales</text>
                  <text x="206" y="80" textAnchor="middle" fontSize="8" fill="#9ADBD5">Owner Sees Only</text>
                </svg>
              </div>
              <h3>Staff only see their own job</h3>
              <p>Waiters tap in orders without ever seeing your daily cash totals, profit, or other branches.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
