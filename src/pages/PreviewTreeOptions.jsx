import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Pause, ArrowRight } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import './PreviewDemos.css';

const FEATURES_LIST = [
  { id: 'qr', short: 'QR Menu', label: 'Tables & QR', line1: 'Guests scan QR in phone browser.', line2: 'Waiter taps OK before kitchen.', note: 'Guests scan QR in phone browser. Waiter taps OK before kitchen.' },
  { id: 'kot', short: 'Kitchen', label: 'Kitchen Slips', line1: 'Thermal KOT slips print or show', line2: 'on screen with live wait times.', note: 'Thermal KOT slips print or show on screen with wait times.' },
  { id: 'bill', short: 'GST Bills', label: 'GST Billing', line1: 'CGST + SGST bills, Cash, UPI or Card.', line2: 'Works smoothly even offline.', note: 'CGST + SGST bills, Cash/UPI/Card, works even offline.' },
  { id: 'stock', short: 'Stock', label: 'Stock & Recipes', line1: 'Ingredients drop automatically by recipe', line2: 'with instant low-stock alerts.', note: 'Ingredients drop automatically by recipe with low-stock alerts.' },
  { id: 'khata', short: 'Khata', label: 'Customer Khata', line1: 'Track customer credit, ageing,', line2: 'and gentle payment reminders.', note: 'Track customer credit, ageing, and gentle payment reminders.' },
  { id: 'staff', short: 'Staff', label: 'Staff & Salary', line1: 'Attendance, shifts, advances,', line2: 'overtime, and monthly payslips.', note: 'Attendance, shifts, advances, overtime, and payslips.' },
  { id: 'reports', short: 'Reports', label: '19 Reports', line1: 'Sales, GST summaries, and cash counts', line2: 'ready in PDF and Excel.', note: 'Sales, GST summaries, and cash counts in PDF & Excel.' },
  { id: 'shops', short: 'All Shops', label: 'Multi-Branch', line1: 'One owner login to switch branches', line2: 'or view all outlets together.', note: 'One owner login to switch branches or view all together.' },
];

export function PreviewTreeOptions() {
  const reduced = usePrefersReducedMotion();
  const [animate, setAnimate] = useState(!reduced);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    document.title = 'One App Visual Ideas (A, B, C) | RestroRaj';
  }, []);

  useEffect(() => {
    if (!animate) return undefined;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % FEATURES_LIST.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [animate]);

  const activeFeature = FEATURES_LIST[activeIdx];

  return (
    <div className={`pv-page ${animate ? 'pv-anim-on' : 'pv-anim-off'}`}>
      {/* Preview Banner */}
      <div className="pv-banner">
        <div className="container pv-banner__inner">
          <span>
            <strong>One App Visual Demo (Ideas A, B, C):</strong> Wheel, Shop Shelf &amp; Switchboard (Live site unchanged)
          </span>
          <div className="pv-banner__links">
            <button
              type="button"
              className="pv-play-btn"
              onClick={() => setAnimate((a) => !a)}
            >
              {animate ? <Pause size={13} /> : <Play size={13} />}
              <span>{animate ? 'Pause All' : 'Play All'}</span>
            </button>
            <Link to="/preview-offline-options" className="pv-switch-btn">
              Offline Demos <ArrowRight size={14} />
            </Link>
            <Link to="/" className="pv-back-link">Back to Live Site</Link>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="pv-head">
            <span className="eyebrow">One App for Everything</span>
            <h1>Three Fresh Visuals (Non-Tree).</h1>
            <p>
              Control Wheel, Shop Shelf, and Switchboard. Click any item or watch it cycle automatically.
            </p>
          </div>

          <div className="pv-hero-list">
            {/* IDEA A: The Restaurant Control Wheel */}
            <article className="pv-hero-option" id="idea-wheel">
              <div className="pv-hero-option__meta">
                <span className="pv-pill">Idea A · Recommended</span>
                <h2>The &ldquo;Restaurant Control Wheel&rdquo;</h2>
                <p>
                  One central RestroRaj Crown dial with 8 spokes around it. Watch the pointer sweep around each capability.
                </p>
              </div>

              <div className="pv-hero-stage">
                <svg viewBox="0 0 840 300" className="pv-hero-svg" aria-label="Idea A: Restaurant Control Wheel with 8 feature spokes">
                  {/* Outer Ring */}
                  <circle cx="235" cy="150" r="106" fill="none" stroke="#0F5C5C" strokeWidth="18" />
                  <circle cx="235" cy="150" r="106" fill="none" stroke="#9ADBD5" strokeWidth="1.5" strokeDasharray="4 6" />

                  {/* Spokes & 8 Outer Nodes */}
                  {FEATURES_LIST.map((item, idx) => {
                    const angle = ((idx * 45 - 90) * Math.PI) / 180;
                    const nx = 235 + Math.cos(angle) * 106;
                    const ny = 150 + Math.sin(angle) * 106;
                    const isSelected = idx === activeIdx;
                    return (
                      <g key={item.id} style={{ cursor: 'pointer' }} onClick={() => setActiveIdx(idx)}>
                        <line
                          x1="235"
                          y1="150"
                          x2={nx}
                          y2={ny}
                          stroke={isSelected ? '#12752A' : '#5FB3AD'}
                          strokeWidth={isSelected ? 3.5 : 1.5}
                        />
                        <rect
                          x={nx - 36}
                          y={ny - 15}
                          width="72"
                          height="30"
                          rx="15"
                          fill={isSelected ? '#12752A' : '#0A4343'}
                          stroke={isSelected ? '#FBFCFC' : '#9ADBD5'}
                          strokeWidth={isSelected ? 2 : 1.4}
                        />
                        <text
                          x={nx}
                          y={ny + 4}
                          textAnchor="middle"
                          fontSize="9"
                          fontWeight="700"
                          fill="#FBFCFC"
                        >
                          {item.short}
                        </text>
                      </g>
                    );
                  })}

                  {/* Center Crown Hub */}
                  <circle cx="235" cy="150" r="42" fill="#0F5C5C" stroke="#9ADBD5" strokeWidth="2.4" />
                  <path d="M221 154 L217 140 L228 148 L235 136 L242 148 L253 140 L249 154 Z" fill="#FBFCFC" stroke="#9ADBD5" strokeWidth="1.2" />
                  <text x="235" y="170" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#9ADBD5">RESTRORAJ</text>

                  {/* Right Live Preview Panel */}
                  <rect x="410" y="54" width="382" height="192" rx="14" fill="#0A4343" stroke="#9ADBD5" strokeWidth="2" />
                  <rect x="434" y="76" width="96" height="22" rx="11" fill="#12752A" />
                  <text x="482" y="90" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FBFCFC">INCLUDED ✓</text>
                  <text x="434" y="132" fontSize="22" fontWeight="700" fill="#FBFCFC">{activeFeature.label}</text>
                  <text x="434" y="164" fontSize="11" fill="#D5E6E5">
                    {activeFeature.line1}
                  </text>
                  <text x="434" y="182" fontSize="11" fill="#D5E6E5">
                    {activeFeature.line2}
                  </text>
                  <rect x="434" y="204" width="334" height="22" rx="6" fill="#0F5C5C" />
                  <text x="601" y="219" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#9ADBD5">
                    Step {activeIdx + 1} of 8 &bull; Click any spoke around the wheel
                  </text>
                </svg>
              </div>
            </article>

            {/* IDEA B: One Shop Shelf (All Real Objects Sitting Together) */}
            <article className="pv-hero-option" id="idea-shelf">
              <div className="pv-hero-option__meta">
                <span className="pv-pill">Idea B</span>
                <h2>&ldquo;One Shop Shelf&rdquo; (Real Objects Together)</h2>
                <p>
                  Every physical tool in your restaurant sitting side-by-side on one shelf, powered by one app.
                </p>
              </div>

              <div className="pv-hero-stage">
                <svg viewBox="0 0 840 270" className="pv-hero-svg" aria-label="Idea B: 8 real restaurant objects sitting on one counter shelf">
                  {/* Top Active Explanation Banner */}
                  <rect x="48" y="22" width="744" height="44" rx="10" fill="#0A4343" stroke="#9ADBD5" strokeWidth="1.6" />
                  <text x="68" y="49" fontSize="12" fontWeight="700" fill="#9ADBD5">{activeFeature.label}:</text>
                  <text x="192" y="49" fontSize="11" fontWeight="600" fill="#FBFCFC">{activeFeature.note}</text>

                  {/* 8 Real Objects on the Shelf */}
                  {FEATURES_LIST.map((item, idx) => {
                    const bx = 56 + idx * 92;
                    const isSelected = idx === activeIdx;
                    return (
                      <g key={item.id} style={{ cursor: 'pointer' }} onClick={() => setActiveIdx(idx)}>
                        <rect
                          x={bx}
                          y="92"
                          width="82"
                          height="108"
                          rx="10"
                          fill={isSelected ? '#0F5C5C' : '#0A4343'}
                          stroke={isSelected ? '#FBFCFC' : '#5FB3AD'}
                          strokeWidth={isSelected ? 2.2 : 1.2}
                        />
                        {/* Distinct simple object silhouette per slot */}
                        {idx === 0 && (
                          <>
                            <rect x={bx + 25} y="106" width="32" height="44" rx="4" fill="#FBFCFC" />
                            <rect x={bx + 31} y="114" width="8" height="8" fill="#0F5C5C" />
                            <rect x={bx + 43} y="114" width="8" height="8" fill="#0F5C5C" />
                            <rect x={bx + 31} y="126" width="8" height="8" fill="#0F5C5C" />
                          </>
                        )}
                        {idx === 1 && (
                          <>
                            <rect x={bx + 21} y="116" width="40" height="28" rx="6" fill="#A84300" stroke="#9ADBD5" strokeWidth="1.4" />
                            <path d={`M${bx + 33} 112 C${bx + 31} 106 ${bx + 37} 102 ${bx + 33} 98`} stroke="#9ADBD5" strokeWidth="1.8" fill="none" />
                            <path d={`M${bx + 47} 112 C${bx + 45} 106 ${bx + 51} 102 ${bx + 47} 98`} stroke="#9ADBD5" strokeWidth="1.8" fill="none" />
                          </>
                        )}
                        {idx === 2 && (
                          <>
                            <path d={`M${bx + 26} 106 H${bx + 56} V150 L${bx + 50} 146 L${bx + 44} 150 L${bx + 38} 146 L${bx + 32} 150 L${bx + 26} 146 Z`} fill="#FBFCFC" />
                            <text x={bx + 41} y="130" textAnchor="middle" fontSize="9" fontWeight="700" fill="#12752A">₹840</text>
                          </>
                        )}
                        {idx === 3 && (
                          <>
                            <rect x={bx + 25} y="110" width="32" height="40" rx="5" fill="#0A4343" stroke="#9ADBD5" strokeWidth="1.5" />
                            <rect x={bx + 27} y="126" width="28" height="22" rx="3" fill="#D5E6E5" />
                          </>
                        )}
                        {idx === 4 && (
                          <>
                            <rect x={bx + 23} y="108" width="36" height="42" rx="4" fill="#A84300" />
                            <rect x={bx + 23} y="108" width="8" height="42" rx="2" fill="#0A4343" />
                            <rect x={bx + 34} y="118" width="20" height="10" rx="2" fill="#FBFCFC" />
                          </>
                        )}
                        {idx === 5 && (
                          <>
                            <circle cx={bx + 41} cy="120" r="10" fill="#9ADBD5" />
                            <path d={`M${bx + 25} 148 C${bx + 25} 134 ${bx + 57} 134 ${bx + 57} 148 Z`} fill="#5FB3AD" />
                          </>
                        )}
                        {idx === 6 && (
                          <>
                            <rect x={bx + 24} y="132" width="8" height="18" rx="2" fill="#9ADBD5" />
                            <rect x={bx + 37} y="122" width="8" height="28" rx="2" fill="#FBFCFC" />
                            <rect x={bx + 50} y="112" width="8" height="38" rx="2" fill="#B5743C" />
                          </>
                        )}
                        {idx === 7 && (
                          <>
                            <path d={`M${bx + 22} 126 L${bx + 41} 110 L${bx + 60} 126 V148 H${bx + 22} Z`} fill="#12752A" stroke="#FBFCFC" strokeWidth="1.4" />
                            <rect x={bx + 36} y="134" width="10" height="14" fill="#FBFCFC" />
                          </>
                        )}

                        <text x={bx + 41} y="176" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FBFCFC">
                          {item.short}
                        </text>
                        <circle cx={bx + 41} cy="190" r="3.5" fill={isSelected ? '#12752A' : '#5FB3AD'} />
                      </g>
                    );
                  })}

                  {/* Counter Shelf Plank */}
                  <rect x="44" y="204" width="752" height="16" rx="8" fill="#9ADBD5" />
                  <text x="420" y="244" textAnchor="middle" fontSize="10" fontWeight="700" fill="#9ADBD5">
                    ALL 8 TOOLS BUILT INTO ONE RESTRORAJ APP
                  </text>
                </svg>
              </div>
            </article>

            {/* IDEA C: Shop Switchboard (8 Physical Switches) */}
            <article className="pv-hero-option" id="idea-switchboard">
              <div className="pv-hero-option__meta">
                <span className="pv-pill">Idea C</span>
                <h2>&ldquo;Shop Switchboard&rdquo; (8 Physical Switches)</h2>
                <p>
                  One clean control board where every restaurant feature is a simple ON switch.
                </p>
              </div>

              <div className="pv-hero-stage">
                <svg viewBox="0 0 840 280" className="pv-hero-svg" aria-label="Idea C: 8 physical switches on a RestroRaj control board">
                  {/* Switchboard Frame */}
                  <rect x="44" y="20" width="752" height="238" rx="14" fill="#0A4343" stroke="#9ADBD5" strokeWidth="2" />
                  <text x="72" y="48" fontSize="10" fontWeight="700" fill="#9ADBD5">RESTRORAJ CONTROL BOARD</text>
                  <text x="768" y="48" textAnchor="end" fontSize="9.5" fontWeight="700" fill="#12752A">ALL 8 INCLUDED ✓</text>

                  {/* 4x2 Physical Switches */}
                  {FEATURES_LIST.map((item, idx) => {
                    const col = idx % 4;
                    const row = Math.floor(idx / 4);
                    const sx = 68 + col * 180;
                    const sy = 68 + row * 72;
                    const isSelected = idx === activeIdx;
                    return (
                      <g key={item.id} style={{ cursor: 'pointer' }} onClick={() => setActiveIdx(idx)}>
                        <rect
                          x={sx}
                          y={sy}
                          width="164"
                          height="56"
                          rx="10"
                          fill={isSelected ? '#0F5C5C' : '#0B4A4A'}
                          stroke={isSelected ? '#FBFCFC' : '#5FB3AD'}
                          strokeWidth={isSelected ? 2 : 1.2}
                        />
                        <text x={sx + 14} y={sy + 32} fontSize="10.5" fontWeight="700" fill="#FBFCFC">
                          {item.short}
                        </text>
                        {/* Physical Toggle Switch */}
                        <rect x={sx + 106} y={sy + 17} width="44" height="22" rx="11" fill="#12752A" />
                        <circle cx={sx + 139} cy={sy + 28} r="8" fill="#FBFCFC" />
                      </g>
                    );
                  })}

                  {/* Bottom Active Note Strip */}
                  <rect x="68" y="216" width="704" height="28" rx="6" fill="#0F5C5C" />
                  <text x="420" y="234" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#9ADBD5">
                    {activeFeature.label} &bull; {activeFeature.note}
                  </text>
                </svg>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
