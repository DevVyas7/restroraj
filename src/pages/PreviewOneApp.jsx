import React, { useEffect, useState } from 'react';
import {
  QrCode,
  UtensilsCrossed,
  Receipt,
  Package,
  BookOpen,
  Users,
  BarChart3,
  Building2,
  Check,
  Calculator,
  FileText,
  ArrowRight,
} from 'lucide-react';
import { Button } from '../components/Button';
import './PreviewOneApp.css';

const FEATURES = [
  {
    id: 'qr',
    name: 'QR Menu',
    desc: 'Guests scan the table QR code in their phone browser.',
    screenTitle: 'Table 4 · QR Order',
    rows: ['2 × Paneer Tikka', '4 × Butter Naan', 'Waiter taps OK before kitchen'],
  },
  {
    id: 'kitchen',
    name: 'Kitchen',
    desc: 'Orders appear on the kitchen screen or print as KOT slips.',
    screenTitle: 'Kitchen · Slip #4',
    rows: ['Table 4 · Paneer Tikka, Butter Naan', 'Waiting time shown by colour', 'One list of items still to cook'],
  },
  {
    id: 'bills',
    name: 'GST Bills',
    desc: 'Formatted bills with CGST and SGST, even when offline.',
    screenTitle: 'Bill · Table 4',
    rows: ['CGST + SGST lines', 'Cash, UPI or Card', 'Prints on 80 mm, 56/58 mm or A4'],
  },
  {
    id: 'stock',
    name: 'Stock',
    desc: 'Ingredients reduce by recipe with each sale.',
    screenTitle: 'Stock · Kitchen Alerts',
    rows: ['Paneer · Updated by recipe', 'Butter · Low-stock alert', 'Supplier bills saved'],
  },
  {
    id: 'khata',
    name: 'Khata',
    desc: 'Track credit customers, pending days, and reminders.',
    screenTitle: 'Khata · Pending Dues',
    rows: ['Customer A · ₹1,200 (12 days)', 'Customer B · ₹850 (5 days)', 'Customer C · ₹2,400 (34 days)'],
  },
  {
    id: 'staff',
    name: 'Staff',
    desc: 'Shifts, attendance, and job-based permissions.',
    screenTitle: 'Staff · Permissions',
    rows: ['Helpers take orders without prices', 'Shift & attendance log', 'Two-step login for control'],
  },
  {
    id: 'reports',
    name: 'Reports',
    desc: '19 reports for sales, cash, and stock in PDF or Excel.',
    screenTitle: 'Reports · 19 Ready',
    rows: ['Today by Cash, UPI, Card & Khata', 'Night check cash count', 'Export to PDF or Excel'],
  },
  {
    id: 'branches',
    name: 'All Branches',
    desc: 'One owner login to switch shops or view all together.',
    screenTitle: 'All Branches · One Login',
    rows: ['Each branch stays separate', 'Owner sees all outlets together', 'Switch shops in one tap'],
  },
];

function SectionCopy() {
  return (
    <div className="poa-copy">
      <h2>One app for everything.</h2>
      <p>
        Tables, kitchen slips, bills, stock, khata, staff and all your branches in one place.
      </p>
      <div className="poa-copy__cta">
        <Button to="/features" variant="secondary">
          See all features
        </Button>
      </div>
    </div>
  );
}

/* A. Feature tiles: different-sized tiles, each with a small visual */
function OptionATiles() {
  return (
    <figure className="poa-fig">
      <div className="poa-bento">
        {/* Wide tile: GST Bills */}
        <div className="poa-tile poa-tile--wide">
          <div className="poa-tile__head">
            <Receipt size={15} aria-hidden="true" />
            <strong>GST Bills</strong>
          </div>
          <div className="poa-mini-bill">
            <div className="poa-mini-bill__row">
              <span>2× Paneer Tikka</span>
              <span className="tabular-nums">₹560</span>
            </div>
            <div className="poa-mini-bill__row">
              <span>CGST + SGST</span>
              <span className="tabular-nums">Included</span>
            </div>
            <div className="poa-mini-bill__total tabular-nums">Total ₹840 · Cash / UPI</div>
          </div>
        </div>

        {/* Standard tile: QR Menu */}
        <div className="poa-tile">
          <div className="poa-tile__head">
            <QrCode size={15} aria-hidden="true" />
            <strong>QR Menu</strong>
          </div>
          <div className="poa-mini-qr" aria-hidden="true">
            <svg viewBox="0 0 64 64" width="52" height="52">
              <rect x="2" y="2" width="60" height="60" rx="6" fill="#FBFCFC" stroke="#CBD5D5" strokeWidth="2" />
              <rect x="10" y="10" width="16" height="16" fill="none" stroke="#0F5C5C" strokeWidth="3" />
              <rect x="15" y="15" width="6" height="6" fill="#0F5C5C" />
              <rect x="38" y="10" width="16" height="16" fill="none" stroke="#0F5C5C" strokeWidth="3" />
              <rect x="43" y="15" width="6" height="6" fill="#0F5C5C" />
              <rect x="10" y="38" width="16" height="16" fill="none" stroke="#0F5C5C" strokeWidth="3" />
              <rect x="15" y="43" width="6" height="6" fill="#0F5C5C" />
              <rect x="38" y="38" width="6" height="6" fill="#101A1A" />
              <rect x="48" y="38" width="6" height="6" fill="#0F5C5C" />
              <rect x="38" y="48" width="16" height="6" fill="#101A1A" />
            </svg>
          </div>
          <span className="poa-tile__sub">Phone browser</span>
        </div>

        {/* Standard tile: Kitchen */}
        <div className="poa-tile">
          <div className="poa-tile__head">
            <UtensilsCrossed size={15} aria-hidden="true" />
            <strong>Kitchen</strong>
          </div>
          <div className="poa-mini-kot">
            <div className="poa-mini-kot__top">
              <strong>Slip #4</strong>
              <span className="poa-status poa-status--green">Live</span>
            </div>
            <span>Table 4 · Cooking</span>
          </div>
        </div>

        {/* Standard tile: Stock */}
        <div className="poa-tile">
          <div className="poa-tile__head">
            <Package size={15} aria-hidden="true" />
            <strong>Stock</strong>
          </div>
          <div className="poa-mini-alert">
            <span className="poa-status poa-status--orange">Low stock</span>
            <span>Butter alert</span>
          </div>
        </div>

        {/* Standard tile: Khata */}
        <div className="poa-tile">
          <div className="poa-tile__head">
            <BookOpen size={15} aria-hidden="true" />
            <strong>Khata</strong>
          </div>
          <div className="poa-mini-khata">
            <span className="poa-status poa-status--red">Due</span>
            <strong className="tabular-nums">₹4,450 total</strong>
          </div>
        </div>

        {/* Wide tile: Reports */}
        <div className="poa-tile poa-tile--wide">
          <div className="poa-tile__head">
            <BarChart3 size={15} aria-hidden="true" />
            <strong>Reports</strong>
            <span className="poa-tile__badge">19 reports</span>
          </div>
          <div className="poa-mini-chart" aria-hidden="true">
            <span style={{ height: '42%' }} />
            <span style={{ height: '65%' }} />
            <span style={{ height: '54%' }} />
            <span style={{ height: '78%' }} />
            <span style={{ height: '92%' }} />
          </div>
        </div>

        {/* Standard tile: Staff */}
        <div className="poa-tile">
          <div className="poa-tile__head">
            <Users size={15} aria-hidden="true" />
            <strong>Staff</strong>
          </div>
          <span className="poa-tile__sub">Roles &amp; shifts</span>
        </div>

        {/* Standard tile: All Branches */}
        <div className="poa-tile">
          <div className="poa-tile__head">
            <Building2 size={15} aria-hidden="true" />
            <strong>All Branches</strong>
          </div>
          <span className="poa-tile__sub">One owner login</span>
        </div>
      </div>
      <figcaption className="poa-caption">Illustration with sample data</figcaption>
    </figure>
  );
}

/* B. Tabbed preview: feature names on the left, matching screen on the right */
function OptionBTabbed() {
  const [activeId, setActiveId] = useState('qr');
  const active = FEATURES.find((f) => f.id === activeId) || FEATURES[0];

  return (
    <figure className="poa-fig">
      <div className="poa-tabbed">
        <div className="poa-tabbed__list" role="tablist" aria-label="RestroRaj features">
          {FEATURES.map((f) => {
            const selected = f.id === activeId;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={selected}
                className={`poa-tabbed__btn ${selected ? 'is-active' : ''}`}
                onClick={() => setActiveId(f.id)}
              >
                {f.name}
              </button>
            );
          })}
        </div>

        <div className="poa-tabbed__screen" role="tabpanel" aria-live="polite">
          <div className="poa-tabbed__bar">
            <strong>{active.screenTitle}</strong>
            <span>RestroRaj</span>
          </div>
          <p className="poa-tabbed__desc">{active.desc}</p>
          <ul className="poa-tabbed__rows">
            {active.rows.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="poa-caption">Illustration with sample data</figcaption>
    </figure>
  );
}

const FEATURE_HIGHLIGHTS = {
  qr: 'Phone browser',
  kitchen: 'Live slips',
  bills: 'Offline ready',
  stock: 'By recipe',
  khata: 'Digital ledger',
  staff: 'Roles & shifts',
  reports: '19 ready',
  branches: 'One login',
};

const FEATURE_ICONS = {
  qr: QrCode,
  kitchen: UtensilsCrossed,
  bills: Receipt,
  stock: Package,
  khata: BookOpen,
  staff: Users,
  reports: BarChart3,
  branches: Building2,
};

/* C. Old way vs. RestroRaj */
function OptionCOldVsNew() {
  return (
    <figure className="poa-fig">
      <div className="poa-compare-v2">
        <div className="poa-old-desk">
          <span className="poa-compare__label">The old way</span>

          <div className="poa-old-stack">
            <div className="poa-paper-slip">
              <div className="poa-paper-slip__head">
                <FileText size={13} aria-hidden="true" />
                <span>Paper slip</span>
              </div>
              <p>Handwritten slips that get lost in rush</p>
            </div>

            <div className="poa-khata-book">
              <div className="poa-khata-book__spine" aria-hidden="true" />
              <div className="poa-khata-book__page">
                <div className="poa-paper-slip__head">
                  <BookOpen size={13} aria-hidden="true" />
                  <span>Khata book</span>
                </div>
                <p>Handwritten balances &amp; missed follow-ups</p>
              </div>
            </div>

            <div className="poa-calc-card">
              <div className="poa-calc-meta">
                <Calculator size={14} aria-hidden="true" />
                <div>
                  <strong>Calculator</strong>
                  <span>Manual cash count at night</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="poa-compare-arrow" aria-hidden="true">
          <ArrowRight size={18} />
        </div>

        <div className="poa-new-app">
          <div className="poa-new-app__bar">
            <strong>RestroRaj</strong>
            <span>One app</span>
          </div>
          <div className="poa-new-app__grid">
            {FEATURES.map((f) => {
              const Icon = FEATURE_ICONS[f.id] || Check;
              return (
                <div key={f.id} className="poa-new-app__item">
                  <span className="poa-new-app__icon" aria-hidden="true">
                    <Icon size={14} />
                  </span>
                  <div>
                    <strong>{f.name}</strong>
                    <span>{FEATURE_HIGHLIGHTS[f.id]}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </figure>
  );
}

/* D. Printed checklist: two columns styled like a restaurant menu card */
function OptionDMenuChecklist() {
  return (
    <figure className="poa-fig">
      <div className="poa-menu-card">
        <div className="poa-menu-card__head">
          <span className="poa-menu-card__eyebrow">RESTRORAJ</span>
          <strong>Everything in one app</strong>
        </div>

        <div className="poa-menu-card__cols">
          {FEATURES.map((f) => (
            <div key={f.id} className="poa-menu-row">
              <span className="poa-menu-check" aria-hidden="true">
                <Check size={13} />
              </span>
              <div>
                <strong>{f.name}</strong>
                <span>{f.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="poa-caption">Illustration with sample data</figcaption>
    </figure>
  );
}

const ALTERNATIVES = [
  { id: 'alt-a', letter: 'A', title: 'Feature tiles', Visual: OptionATiles },
  { id: 'alt-b', letter: 'B', title: 'Tabbed preview', Visual: OptionBTabbed },
  { id: 'alt-c', letter: 'C', title: 'Old way vs. RestroRaj', Visual: OptionCOldVsNew },
  { id: 'alt-d', letter: 'D', title: 'Printed checklist', Visual: OptionDMenuChecklist },
];

export function PreviewOneApp() {
  useEffect(() => {
    document.title = 'Preview · One App for Everything (A–D) | RestroRaj';
  }, []);

  return (
    <div className="poa-page">
      <section className="poa-intro">
        <div className="container">
          <span className="eyebrow">Preview · One app for everything</span>
          <h1>4 alternatives for comparison</h1>
        </div>
      </section>

      {ALTERNATIVES.map(({ id, letter, title, Visual }, idx) => (
        <section
          key={id}
          id={id}
          className={`section poa-band ${idx % 2 === 1 ? 'section--alt' : ''}`}
        >
          <div className="container">
            <div className="poa-label">
              <span className="poa-label__badge">{letter}</span>
              <strong>{title}</strong>
            </div>

            <div className="poa-split">
              <div className="poa-visual">
                <Visual />
              </div>
              <SectionCopy />
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
