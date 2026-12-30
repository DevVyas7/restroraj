import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Utensils,
  Coffee,
  Zap,
  PackageCheck,
  Building2,
  Check,
  Layers,
} from 'lucide-react';
import './PreviewDemos.css';

const SHARED_CORE = [
  { name: 'Offline GST Billing', note: 'Works even without internet' },
  { name: 'Kitchen Slips (KOT)', note: 'Thermal print or kitchen screen' },
  { name: 'Recipe Stock Control', note: 'Auto-deducts paneer, butter & items' },
  { name: 'Staff & Salary', note: 'Attendance, shifts & payslips' },
  { name: 'Customer Khata', note: 'Credit ledger & due reminders' },
  { name: '19 PDF/Excel Reports', note: 'Day-close cash & GST summaries' },
];

const BUSINESS_LIST = [
  {
    id: 'restaurants',
    name: 'Restaurants',
    short: 'Dine-in tables',
    icon: Utensils,
    tabLabel: 'Table Map',
    stat: '12 Tables · QR OK',
    points: [
      'Live Free, Eating, Ready & Bill table statuses',
      'Table QR ordering with waiter OK before kitchen',
      'Merge & split tables anytime with Undo',
      'Table reservations & split-bill payments',
    ],
    miniSvg: (
      <svg viewBox="0 0 220 74" className="phd-mini-svg" aria-hidden="true">
        <rect x="8" y="12" width="60" height="50" rx="7" fill="#F1F4F4" stroke="#0F5C5C" strokeWidth="1.5" />
        <text x="38" y="35" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F5C5C">T1</text>
        <text x="38" y="51" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#12752A">Free</text>
        <rect x="80" y="12" width="60" height="50" rx="7" fill="#0F5C5C" />
        <text x="110" y="35" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FBFCFC">T4</text>
        <text x="110" y="51" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#9ADBD5">₹840</text>
        <rect x="152" y="12" width="60" height="50" rx="7" fill="#F1F4F4" stroke="#B5743C" strokeWidth="1.5" />
        <text x="182" y="35" textAnchor="middle" fontSize="11" fontWeight="700" fill="#101A1A">T5</text>
        <text x="182" y="51" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#A84300">Bill</text>
      </svg>
    ),
  },
  {
    id: 'cafes',
    name: 'Cafés',
    short: 'Cups & loyalty',
    icon: Coffee,
    tabLabel: 'Sizes & Pts',
    stat: 'S / M / L · +50 Pts',
    points: [
      'Small, Medium & Large cup pricing',
      'Extra shot, syrups & milk add-on buttons',
      'Loyalty points, birthday & anniversary offers',
      'Happy-hour pricing & discount coupons',
    ],
    miniSvg: (
      <svg viewBox="0 0 220 74" className="phd-mini-svg" aria-hidden="true">
        <rect x="10" y="14" width="32" height="46" rx="6" fill="#F1F4F4" stroke="#CBD5D5" strokeWidth="1.4" />
        <text x="26" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="#101A1A">S</text>
        <rect x="48" y="14" width="32" height="46" rx="6" fill="#0F5C5C" />
        <text x="64" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FBFCFC">M</text>
        <rect x="86" y="14" width="32" height="46" rx="6" fill="#F1F4F4" stroke="#CBD5D5" strokeWidth="1.4" />
        <text x="102" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="#101A1A">L</text>
        <rect x="128" y="14" width="82" height="46" rx="7" fill="#0F5C5C" stroke="#12752A" strokeWidth="1.5" />
        <text x="169" y="36" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FBFCFC">+50 Pts</text>
        <text x="169" y="50" textAnchor="middle" fontSize="9" fill="#9ADBD5">Regular ✓</text>
      </svg>
    ),
  },
  {
    id: 'qsr',
    name: 'QSR',
    short: 'Counter tokens',
    icon: Zap,
    tabLabel: 'Tokens',
    stat: 'Now Serving #14',
    points: [
      '1-tap QSR token numbers (#14, #15)',
      'Fast dish search by typing 2–3 letters',
      'Separate dine-in, takeaway & delivery modes',
      'Fixed or per-km delivery charge calculation',
    ],
    miniSvg: (
      <svg viewBox="0 0 220 74" className="phd-mini-svg" aria-hidden="true">
        <rect x="10" y="12" width="92" height="50" rx="7" fill="#0F5C5C" />
        <text x="56" y="32" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#9ADBD5">SERVING</text>
        <text x="56" y="52" textAnchor="middle" fontSize="16" fontWeight="700" fill="#FBFCFC">#14</text>
        <rect x="114" y="12" width="96" height="50" rx="7" fill="#F1F4F4" stroke="#12752A" strokeWidth="1.5" />
        <text x="162" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#101A1A">Token #15</text>
        <text x="162" y="50" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#12752A">Preparing</text>
      </svg>
    ),
  },
  {
    id: 'tiffin',
    name: 'Tiffin',
    short: 'Lunch & dinner',
    icon: PackageCheck,
    tabLabel: 'Tiffin Lists',
    stat: '24 Lunch · 18 Dinner',
    points: [
      'Separate Lunch & Dinner kitchen prep lists',
      'Monthly tiffin subscriber plans & renewals',
      'Party & event quotations with advance tracking',
      'Monthly Khata dues & payment reminders',
    ],
    miniSvg: (
      <svg viewBox="0 0 220 74" className="phd-mini-svg" aria-hidden="true">
        <rect x="10" y="12" width="96" height="22" rx="5" fill="#0F5C5C" />
        <text x="58" y="27" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FBFCFC">Lunch · 24</text>
        <rect x="10" y="40" width="96" height="22" rx="5" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1.3" />
        <text x="58" y="55" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F5C5C">Dinner · 18</text>
        <rect x="116" y="12" width="94" height="50" rx="7" fill="#F1F4F4" stroke="#12752A" strokeWidth="1.5" />
        <text x="163" y="35" textAnchor="middle" fontSize="10" fontWeight="700" fill="#101A1A">Party Quote</text>
        <text x="163" y="50" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#12752A">Advance ✓</text>
      </svg>
    ),
  },
  {
    id: 'multi-branch',
    name: 'Multi-Branch',
    short: '2+ outlets',
    icon: Building2,
    tabLabel: 'All Outlets',
    stat: '1 Owner Login',
    points: [
      'One owner login for all branches together',
      'Compare outlet sales or switch stores fast',
      'Separate stock, staff & menus per outlet',
      'Job-based staff permissions & activity logs',
    ],
    miniSvg: (
      <svg viewBox="0 0 220 74" className="phd-mini-svg" aria-hidden="true">
        <rect x="10" y="12" width="66" height="22" rx="5" fill="#F1F4F4" stroke="#0F5C5C" strokeWidth="1.4" />
        <text x="43" y="27" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F5C5C">Main</text>
        <rect x="10" y="40" width="66" height="22" rx="5" fill="#F1F4F4" stroke="#0F5C5C" strokeWidth="1.4" />
        <text x="43" y="55" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F5C5C">City</text>
        <path d="M76 23 L114 37 M76 51 L114 37" stroke="#0F5C5C" strokeWidth="1.6" strokeDasharray="3 3" />
        <rect x="116" y="14" width="94" height="46" rx="7" fill="#0F5C5C" stroke="#12752A" strokeWidth="1.5" />
        <text x="163" y="36" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FBFCFC">1 Owner</text>
        <text x="163" y="50" textAnchor="middle" fontSize="9" fill="#9ADBD5">All Shops ✓</text>
      </svg>
    ),
  },
];

const PRESETS = [
  { label: 'Dine-In + Tiffin', ids: ['restaurants', 'tiffin'] },
  { label: 'Café + QSR', ids: ['cafes', 'qsr'] },
  { label: 'Multi-Outlet Chain', ids: ['restaurants', 'qsr', 'multi-branch'] },
];

export function PreviewHybridDesigns() {
  const [pickedA, setPickedA] = useState(['restaurants', 'tiffin']);
  const [pickedB, setPickedB] = useState(['cafes', 'qsr']);
  const [pickedC, setPickedC] = useState(['restaurants', 'cafes', 'multi-branch']);

  useEffect(() => {
    document.title = '3 Hybrid Businesses Page Designs | RestroRaj';
  }, []);

  const toggleItem = (setter, id) => {
    setter((prev) => {
      if (prev.includes(id)) {
        return prev.length === 1 ? prev : prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
  };

  const selectedA = BUSINESS_LIST.filter((b) => pickedA.includes(b.id));
  const selectedB = BUSINESS_LIST.filter((b) => pickedB.includes(b.id));
  const selectedC = BUSINESS_LIST.filter((b) => pickedC.includes(b.id));

  return (
    <div className="pv-page">
      <div className="pv-banner">
        <div className="container pv-banner__inner">
          <span>
            <strong>Option 3 — 3 Design Styles:</strong> Pick the layout you like best for the unified Businesses page
          </span>
          <div className="pv-banner__links">
            <Link to="/preview-business-options" className="pv-switch-btn">
              Earlier Concepts
            </Link>
            <Link to="/" className="pv-back-link">Back to Live Site</Link>
          </div>
        </div>
      </div>

      {/* =====================================================================
          DESIGN A: Visual Counter Station Stack + Core Foundation Bar
         ===================================================================== */}
      <section className="section pb-band">
        <div className="container">
          <div className="pb-head">
            <span className="eyebrow">Design A · Visual Station Stack</span>
            <h2>Visual Counter Stations Connected to One Core</h2>
            <p>
              Toggle shop styles on top; each selected business renders as a visual station card plugged into the RestroRaj Core bar below.
            </p>
          </div>

          <div className="phd-bar" role="group" aria-label="Design A business selector">
            {BUSINESS_LIST.map((b) => {
              const Icon = b.icon;
              const on = pickedA.includes(b.id);
              return (
                <button
                  key={b.id}
                  type="button"
                  aria-pressed={on}
                  className={`phd-chip ${on ? 'is-on' : ''}`}
                  onClick={() => toggleItem(setPickedA, b.id)}
                >
                  <span className="phd-chip__box" aria-hidden="true">{on && <Check size={12} />}</span>
                  <Icon size={15} aria-hidden="true" />
                  <span>{b.name}</span>
                </button>
              );
            })}
          </div>

          <div className="phd-a-grid">
            {selectedA.map((b) => {
              const Icon = b.icon;
              return (
                <article key={b.id} className="phd-a-card">
                  <div className="phd-a-card__head">
                    <span className="phd-a-icon" aria-hidden="true"><Icon size={16} /></span>
                    <div>
                      <h3>{b.name}</h3>
                      <small>{b.short}</small>
                    </div>
                  </div>
                  <div className="phd-a-visual">{b.miniSvg}</div>
                  <ul className="pb-list pb-list--compact">
                    {b.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                  <span className="phd-a-plug" aria-hidden="true" />
                </article>
              );
            })}
          </div>

          <div className="phd-a-core">
            <div className="phd-a-core__label">
              <Layers size={16} aria-hidden="true" />
              <strong>Shared RestroRaj Core</strong>
              <span>Powers every selected station automatically</span>
            </div>
            <div className="pb-core-chips">
              {SHARED_CORE.map((c) => (
                <span key={c.name} className="pb-core-chip pb-core-chip--engine">
                  <Check size={12} aria-hidden="true" />
                  {c.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          DESIGN B: Unified App Screen Simulator + 1-Tap Presets
         ===================================================================== */}
      <section className="section pb-band pb-band--alt">
        <div className="container">
          <div className="pb-head">
            <span className="eyebrow">Design B · Live App Screen Simulator</span>
            <h2>See Your Combined RestroRaj Screen</h2>
            <p>
              Pick presets or individual styles on the left to watch one RestroRaj screen adapt its modules on the right.
            </p>
          </div>

          <div className="phd-b-wrap">
            <div className="phd-b-left">
              <div className="phd-b-presets">
                <span className="phd-b-label">Quick Presets</span>
                <div className="phd-b-preset-row">
                  {PRESETS.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      className="phd-preset-btn"
                      onClick={() => setPickedB(p.ids)}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pb-bp-cards">
                {BUSINESS_LIST.map((b) => {
                  const Icon = b.icon;
                  const on = pickedB.includes(b.id);
                  return (
                    <button
                      key={b.id}
                      type="button"
                      aria-pressed={on}
                      className={`pb-bp-toggle ${on ? 'is-checked' : ''}`}
                      onClick={() => toggleItem(setPickedB, b.id)}
                    >
                      <span className="pb-bp-toggle__icon" aria-hidden="true"><Icon size={16} /></span>
                      <span className="pb-bp-toggle__text">
                        <strong>{b.name}</strong>
                        <small>{b.short}</small>
                      </span>
                      <span className="pb-multi-check" aria-hidden="true">{on && <Check size={13} />}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="phd-b-screen" aria-live="polite">
              <div className="phd-b-topbar">
                <div className="phd-b-brand">
                  <span className="phd-b-dot" aria-hidden="true" />
                  <strong>RestroRaj Workspace</strong>
                </div>
              </div>

              <div className="phd-b-body">
                {selectedB.map((b) => {
                  const Icon = b.icon;
                  return (
                    <div key={b.id} className="phd-b-module">
                      <div className="phd-b-module__head">
                        <span className="phd-b-module__title">
                          <Icon size={15} aria-hidden="true" />
                          <strong>{b.name}</strong>
                        </span>
                      </div>
                      <ul className="pb-list pb-list--compact">
                        {b.points.map((pt) => <li key={pt}>{pt}</li>)}
                      </ul>
                    </div>
                  );
                })}
              </div>

              <div className="phd-b-foot">
                <span>Always Running Underneath:</span>
                <div className="phd-b-foot-pills">
                  {SHARED_CORE.map((c) => (
                    <span key={c.name}>{c.name} ✓</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          DESIGN C: Executive 2-Zone Matrix (Shared Core + Bifurcated Rows)
         ===================================================================== */}
      <section className="section pb-band">
        <div className="container">
          <div className="pb-head">
            <span className="eyebrow">Design C · Executive Capability Matrix</span>
            <h2>Clean 2-Zone Split: Shared Core &amp; Shop-Specific Rows</h2>
            <p>
              Ultra-scannable layout pairing a 6-pillar shared grid with crisp horizontal rows for each selected business.
            </p>
          </div>

          <div className="phd-bar" role="group" aria-label="Design C business selector">
            {BUSINESS_LIST.map((b) => {
              const Icon = b.icon;
              const on = pickedC.includes(b.id);
              return (
                <button
                  key={b.id}
                  type="button"
                  aria-pressed={on}
                  className={`phd-chip ${on ? 'is-on' : ''}`}
                  onClick={() => toggleItem(setPickedC, b.id)}
                >
                  <span className="phd-chip__box" aria-hidden="true">{on && <Check size={12} />}</span>
                  <Icon size={15} aria-hidden="true" />
                  <span>{b.name}</span>
                </button>
              );
            })}
          </div>

          <div className="phd-c-zone">
            <div className="phd-c-zone__head">
              <strong>1. Shared Foundation</strong>
              <span>Connected across all {selectedC.length} selected business types</span>
            </div>
            <div className="phd-c-core-grid">
              {SHARED_CORE.map((c) => (
                <div key={c.name} className="phd-c-core-item">
                  <span className="phd-c-check" aria-hidden="true"><Check size={13} /></span>
                  <div>
                    <strong>{c.name}</strong>
                    <small>{c.note}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="phd-c-zone phd-c-zone--special">
            <div className="phd-c-zone__head">
              <strong>2. Specialized Workflows Added ({selectedC.length})</strong>
              <span>Bifurcated tools unlocked for your selection</span>
            </div>
            <div className="phd-c-rows">
              {selectedC.map((b) => {
                const Icon = b.icon;
                return (
                  <div key={b.id} className="phd-c-row">
                    <div className="phd-c-row__biz">
                      <span className="pb-fork-icon" aria-hidden="true"><Icon size={17} /></span>
                      <div>
                        <strong>{b.name}</strong>
                        <small>{b.short}</small>
                      </div>
                    </div>
                    <ul className="phd-c-row__pts">
                      {b.points.map((pt) => <li key={pt}>{pt}</li>)}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
