import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Utensils,
  Coffee,
  Zap,
  PackageCheck,
  Building2,
  Check,
} from 'lucide-react';
import './PreviewDemos.css';

const SHARED_CORE = [
  'Offline GST Billing',
  'Kitchen Slips (KOT)',
  'Recipe Stock Control',
  'Staff & Salary',
  'Customer Khata',
  '19 PDF/Excel Reports',
];

const BUSINESS_DATA = [
  {
    id: 'restaurants',
    name: 'Restaurants',
    tag: 'Dine-in & Table Service',
    icon: Utensils,
    headline: 'Built for full table service and kitchen timing.',
    special: [
      'Live table status (Free, Eating, Ready, Bill)',
      'Table QR ordering with waiter approval',
      'Merge & split tables anytime with Undo',
      'Table reservations & split-bill payments',
    ],
    diagram: (
      <svg viewBox="0 0 320 140" className="pb-svg" aria-label="Restaurant table floor with statuses">
        <rect x="20" y="24" width="80" height="92" rx="10" fill="#F1F4F4" stroke="#0F5C5C" strokeWidth="1.8" />
        <text x="60" y="60" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0F5C5C">T1</text>
        <text x="60" y="82" textAnchor="middle" fontSize="11" fontWeight="600" fill="#12752A">Free</text>

        <rect x="120" y="24" width="80" height="92" rx="10" fill="#0F5C5C" stroke="#0B4A4A" strokeWidth="1.8" />
        <text x="160" y="60" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FBFCFC">T4</text>
        <text x="160" y="82" textAnchor="middle" fontSize="11" fontWeight="600" fill="#9ADBD5">Eating · ₹840</text>

        <rect x="220" y="24" width="80" height="92" rx="10" fill="#F1F4F4" stroke="#B5743C" strokeWidth="1.8" />
        <text x="260" y="60" textAnchor="middle" fontSize="14" fontWeight="700" fill="#101A1A">T5</text>
        <text x="260" y="82" textAnchor="middle" fontSize="11" fontWeight="600" fill="#A84300">Bill Printed</text>
      </svg>
    ),
  },
  {
    id: 'cafes',
    name: 'Cafés',
    tag: 'Custom Drinks & Regulars',
    icon: Coffee,
    headline: 'Built for cup sizes, add-ons, and repeat regulars.',
    special: [
      'Small, Medium & Large cup pricing',
      'Extra shot, syrups & milk add-on buttons',
      'Loyalty points & birthday/anniversary offers',
      'Happy-hour pricing & discount coupons',
    ],
    diagram: (
      <svg viewBox="0 0 320 140" className="pb-svg" aria-label="Cafe cup sizes and loyalty points">
        <rect x="22" y="24" width="134" height="92" rx="10" fill="#F1F4F4" stroke="#0F5C5C" strokeWidth="1.6" />
        <text x="89" y="50" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F5C5C">Cold Coffee</text>
        <rect x="34" y="64" width="32" height="32" rx="6" fill="#FBFCFC" stroke="#CBD5D5" strokeWidth="1.2" />
        <text x="50" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="#101A1A">S</text>
        <rect x="73" y="64" width="32" height="32" rx="6" fill="#0F5C5C" />
        <text x="89" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FBFCFC">M</text>
        <rect x="112" y="64" width="32" height="32" rx="6" fill="#FBFCFC" stroke="#CBD5D5" strokeWidth="1.2" />
        <text x="128" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="#101A1A">L</text>

        <rect x="172" y="24" width="126" height="92" rx="10" fill="#0F5C5C" stroke="#12752A" strokeWidth="1.6" />
        <text x="235" y="58" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FBFCFC">Regular Guest</text>
        <text x="235" y="82" textAnchor="middle" fontSize="12" fontWeight="700" fill="#9ADBD5">+50 Loyalty Pts</text>
      </svg>
    ),
  },
  {
    id: 'qsr',
    name: 'QSR & Food Courts',
    tag: 'Fast Counter & Tokens',
    icon: Zap,
    headline: 'Built for speed when a counter queue builds up.',
    special: [
      '1-tap token number generation (#14, #15)',
      'Fast dish search by typing 2–3 letters',
      'Separate dine-in, takeaway & delivery modes',
      'Fixed or per-km delivery charge calculation',
    ],
    diagram: (
      <svg viewBox="0 0 320 140" className="pb-svg" aria-label="QSR counter token display">
        <rect x="24" y="24" width="124" height="92" rx="10" fill="#0F5C5C" stroke="#0B4A4A" strokeWidth="1.8" />
        <text x="86" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#9ADBD5">NOW SERVING</text>
        <text x="86" y="92" textAnchor="middle" fontSize="26" fontWeight="700" fill="#FBFCFC">#14</text>

        <rect x="166" y="24" width="130" height="92" rx="10" fill="#F1F4F4" stroke="#12752A" strokeWidth="1.8" />
        <text x="231" y="56" textAnchor="middle" fontSize="12" fontWeight="700" fill="#101A1A">Token #15</text>
        <rect x="186" y="72" width="90" height="26" rx="13" fill="#12752A" />
        <text x="231" y="89" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FBFCFC">Preparing</text>
      </svg>
    ),
  },
  {
    id: 'tiffin',
    name: 'Tiffin & Catering',
    tag: 'Daily Meals & Party Orders',
    icon: PackageCheck,
    headline: 'Built for daily lunch/dinner lists and bulk quotations.',
    special: [
      'Separate Lunch & Dinner kitchen prep lists',
      'Monthly tiffin subscriber plans & renewals',
      'Party & event quotations with advance logs',
      'Monthly Khata statements & payment reminders',
    ],
    diagram: (
      <svg viewBox="0 0 320 140" className="pb-svg" aria-label="Tiffin lunch and dinner counts">
        <rect x="22" y="22" width="130" height="42" rx="8" fill="#0F5C5C" />
        <text x="87" y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FBFCFC">Lunch · 24 Boxes</text>

        <rect x="22" y="76" width="130" height="42" rx="8" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1.5" />
        <text x="87" y="102" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F5C5C">Dinner · 18 Boxes</text>

        <rect x="170" y="22" width="128" height="96" rx="10" fill="#F1F4F4" stroke="#12752A" strokeWidth="1.6" />
        <text x="234" y="58" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#101A1A">Party Quote</text>
        <text x="234" y="84" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#12752A">Advance Paid ✓</text>
      </svg>
    ),
  },
  {
    id: 'multi-branch',
    name: 'Multi-Branch',
    tag: '2+ Outlets · 1 Owner Login',
    icon: Building2,
    headline: 'Built to run multiple outlets without separate logins.',
    special: [
      'Single owner login across all branches',
      'Compare branch sales or view combined totals',
      'Keep stock, menus & staff separate per outlet',
      'Role-based staff permissions & activity logs',
    ],
    diagram: (
      <svg viewBox="0 0 320 140" className="pb-svg" aria-label="Multiple outlets connected to one owner login">
        <rect x="20" y="24" width="96" height="38" rx="8" fill="#F1F4F4" stroke="#0F5C5C" strokeWidth="1.6" />
        <text x="68" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F5C5C">Main Shop</text>

        <rect x="20" y="78" width="96" height="38" rx="8" fill="#F1F4F4" stroke="#0F5C5C" strokeWidth="1.6" />
        <text x="68" y="102" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F5C5C">City Shop</text>

        <path d="M116 43 L172 70 M116 97 L172 70" stroke="#0F5C5C" strokeWidth="2" strokeDasharray="4 4" />

        <rect x="174" y="34" width="126" height="72" rx="10" fill="#0F5C5C" stroke="#12752A" strokeWidth="1.8" />
        <text x="237" y="65" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#FBFCFC">1 Owner Login</text>
        <text x="237" y="87" textAnchor="middle" fontSize="11" fontWeight="600" fill="#9ADBD5">All Outlets ✓</text>
      </svg>
    ),
  },
];

export function PreviewBusinessOptions() {
  const [selectedId, setSelectedId] = useState('restaurants');
  const [pickedMulti, setPickedMulti] = useState(['restaurants', 'tiffin']);

  useEffect(() => {
    document.title = 'Businesses Page Demos | RestroRaj';
  }, []);

  const activeBiz = BUSINESS_DATA.find((b) => b.id === selectedId) || BUSINESS_DATA[0];

  const toggleMulti = (id) => {
    setPickedMulti((prev) => {
      if (prev.includes(id)) {
        return prev.length === 1 ? prev : prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
  };

  const selectedBusinesses = BUSINESS_DATA.filter((b) => pickedMulti.includes(b.id));

  return (
    <div className="pv-page">
      <div className="pv-banner">
        <div className="container pv-banner__inner">
          <span>
            <strong>Businesses Page Concepts:</strong> 3 ways to connect the shared core &amp; bifurcate each business
          </span>
          <div className="pv-banner__links">
            <Link to="/" className="pv-back-link">Back to Live Site</Link>
          </div>
        </div>
      </div>

      {/* =====================================================================
          IDEA 1: Special for Your Shop + Shared Core (Interactive Switcher)
         ===================================================================== */}
      <section className="section pb-band">
        <div className="container">
          <div className="pb-head">
            <span className="eyebrow">Idea 1 · Interactive Switcher</span>
            <h2>&ldquo;Special for Your Shop + Shared Core&rdquo;</h2>
            <p>
              Tap a business type to highlight its unique tools while keeping the shared RestroRaj base visible below.
            </p>
          </div>

          <div className="pb-tabs" role="tablist" aria-label="Select business type">
            {BUSINESS_DATA.map((b) => {
              const Icon = b.icon;
              const isSelected = b.id === selectedId;
              return (
                <button
                  key={b.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`pb-tab ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setSelectedId(b.id)}
                >
                  <Icon size={16} aria-hidden="true" />
                  <span>{b.name}</span>
                </button>
              );
            })}
          </div>

          <div className="pb-stage">
            <div className="pb-stage__main">
              <div className="pb-stage__visual">{activeBiz.diagram}</div>
              <div className="pb-stage__copy">
                <span className="pb-pill">Special for {activeBiz.name}</span>
                <h3>{activeBiz.headline}</h3>
                <ul className="pb-list">
                  {activeBiz.special.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pb-core-strip">
              <span className="pb-core-strip__label">Plus included for every business:</span>
              <div className="pb-core-chips">
                {SHARED_CORE.map((core) => (
                  <span key={core} className="pb-core-chip">
                    <Check size={13} aria-hidden="true" />
                    {core}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          IDEA 2: One Shared Core -> 5 Counter Workflows (Visual Fork)
         ===================================================================== */}
      <section className="section pb-band pb-band--alt">
        <div className="container">
          <div className="pb-head">
            <span className="eyebrow">Idea 2 · Visual Fork Layout</span>
            <h2>&ldquo;One Shared Core → 5 Counter Workflows&rdquo;</h2>
            <p>
              Explain the shared RestroRaj foundation once at the top, then fork into each business&apos;s unique tools.
            </p>
          </div>

          <div className="pb-fork-core">
            <span className="pb-pill">Shared by All 5 Businesses</span>
            <div className="pb-core-chips pb-core-chips--center">
              {SHARED_CORE.map((core) => (
                <span key={core} className="pb-core-chip pb-core-chip--teal">
                  <Check size={13} aria-hidden="true" />
                  {core}
                </span>
              ))}
            </div>
          </div>

          <div className="pb-fork-stem" aria-hidden="true">
            <span className="pb-fork-stem__line" />
            <span className="pb-fork-stem__label">How it adapts to your counter</span>
          </div>

          <div className="pb-fork-grid">
            {BUSINESS_DATA.map((b) => {
              const Icon = b.icon;
              return (
                <article key={b.id} className="pb-fork-card">
                  <div className="pb-fork-card__top">
                    <span className="pb-fork-icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <div>
                      <h3>{b.name}</h3>
                      <span className="pb-fork-tag">{b.tag}</span>
                    </div>
                  </div>
                  <ul className="pb-list pb-list--compact">
                    {b.special.slice(0, 3).map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          IDEA 3: Multi-Select Your Shop Style (Live Counter Blueprint)
         ===================================================================== */}
      <section className="section pb-band">
        <div className="container">
          <div className="pb-head">
            <span className="eyebrow">Idea 3 · Interactive Setup Blueprint</span>
            <h2>&ldquo;Build Your Restaurant Setup in One App&rdquo;</h2>
            <p>
              Select every way you serve guests (for example Restaurants + Tiffin) to see how RestroRaj connects your counter stations onto one shared core.
            </p>
          </div>

          <div className="pb-bp-wrap">
            {/* Left: 5 Interactive Business Style Cards */}
            <div className="pb-bp-selector" role="group" aria-label="Select one or more business types">
              <div className="pb-bp-selector__head">
                <strong>Select your shop style(s)</strong>
                <span>{selectedBusinesses.length} active in 1 account</span>
              </div>

              <div className="pb-bp-cards">
                {BUSINESS_DATA.map((b) => {
                  const Icon = b.icon;
                  const checked = pickedMulti.includes(b.id);
                  return (
                    <button
                      key={b.id}
                      type="button"
                      aria-pressed={checked}
                      className={`pb-bp-toggle ${checked ? 'is-checked' : ''}`}
                      onClick={() => toggleMulti(b.id)}
                    >
                      <span className="pb-bp-toggle__icon" aria-hidden="true">
                        <Icon size={17} />
                      </span>
                      <span className="pb-bp-toggle__text">
                        <strong>{b.name}</strong>
                        <small>{b.tag}</small>
                      </span>
                      <span className="pb-multi-check" aria-hidden="true">
                        {checked && <Check size={13} />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Live Connected Blueprint Visual */}
            <div className="pb-bp-board" aria-live="polite">
              <div className="pb-bp-board__head">
                <span className="pb-pill">Live Setup Blueprint</span>
                <span className="pb-bp-board__count">
                  {selectedBusinesses.map((b) => b.name).join(' + ')}
                </span>
              </div>

              {/* Active Station Modules Connected Above Core */}
              <div className="pb-bp-stations">
                {selectedBusinesses.map((b) => {
                  const Icon = b.icon;
                  return (
                    <div key={b.id} className="pb-bp-station">
                      <div className="pb-bp-station__head">
                        <Icon size={15} aria-hidden="true" />
                        <strong>{b.name}</strong>
                      </div>
                      <ul className="pb-list pb-list--compact">
                        {b.special.slice(0, 2).map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                      <span className="pb-bp-stem" aria-hidden="true" />
                    </div>
                  );
                })}
              </div>

              {/* Shared RestroRaj Core Engine Base */}
              <div className="pb-bp-engine">
                <div className="pb-bp-engine__title">
                  <strong>1 Shared RestroRaj Core</strong>
                  <span>Always included for every station above</span>
                </div>
                <div className="pb-core-chips">
                  {SHARED_CORE.map((core) => (
                    <span key={core} className="pb-core-chip pb-core-chip--engine">
                      <Check size={12} aria-hidden="true" />
                      {core}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
