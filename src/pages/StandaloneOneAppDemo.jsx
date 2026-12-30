import React, { useEffect, useState } from 'react';
import {
  Utensils,
  UtensilsCrossed,
  Receipt,
  Package,
  BookOpen,
  Users,
  BarChart3,
  Building2,
  Zap,
  ChefHat,
  UserCheck,
  Crown,
  Check,
  RotateCcw,
} from 'lucide-react';
import './StandaloneOneAppDemo.css';

/* Unique Idea 1: One Action Ripples Across All 8 Departments */
function Idea1Ripple() {
  const [settled, setSettled] = useState(true);

  const impacts = [
    { dept: 'Tables & QR', before: 'Table 4 · Dining', after: 'Table 4 · Free', Icon: Utensils },
    { dept: 'Kitchen KOT', before: 'KOT #18 · Cooking', after: 'KOT #18 · Served', Icon: UtensilsCrossed },
    { dept: 'GST Billing', before: 'Draft ₹840', after: 'Bill #1042 Printed', Icon: Receipt },
    { dept: 'Stock & Recipe', before: 'Paneer 2.05 kg', after: 'Paneer 1.80 kg (-250g)', Icon: Package },
    { dept: 'Customer Khata', before: 'Balance ₹1,200', after: 'UPI ₹840 Recorded', Icon: BookOpen },
    { dept: 'Staff Shift', before: 'Helper 1 · Active', after: 'Order logged to Helper 1', Icon: Users },
    { dept: '19 Reports', before: 'Day Total ₹12,400', after: 'Day Total ₹13,240', Icon: BarChart3 },
    { dept: 'Multi-Branch', before: 'Syncing...', after: 'Owner Hub Updated', Icon: Building2 },
  ];

  return (
    <div className="uq-card">
      <div className="uq-ripple-top">
        <div>
          <span className="uq-eyebrow">1 Action → 8 Updates</span>
          <strong>Table 4 · 2× Paneer Tikka, 4× Butter Naan (₹840)</strong>
        </div>
        <button
          type="button"
          className={`uq-btn ${settled ? 'is-settled' : ''}`}
          onClick={() => setSettled((v) => !v)}
        >
          {settled ? (
            <>
              <RotateCcw size={14} aria-hidden="true" /> Reset Order
            </>
          ) : (
            <>
              <Zap size={14} aria-hidden="true" /> Settle ₹840 Bill
            </>
          )}
        </button>
      </div>

      <div className="uq-ripple-grid">
        {impacts.map(({ dept, before, after, Icon }) => (
          <div key={dept} className={`uq-ripple-node ${settled ? 'is-done' : ''}`}>
            <div className="uq-ripple-node__head">
              <Icon size={14} aria-hidden="true" />
              <span>{dept}</span>
            </div>
            <strong className="tabular-nums">{settled ? after : before}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Unique Idea 2: Restaurant Floor-to-Backoffice Blueprint */
const ZONES = [
  {
    id: 'floor',
    title: 'Dining Floor',
    tool: 'Tables & QR Menu',
    detail: 'Guests scan QR at Table 4; waiter accepts on phone before kitchen.',
    Icon: Utensils,
    x: 'left',
  },
  {
    id: 'kitchen',
    title: 'Kitchen Pass',
    tool: 'KOT Slips & Wait Times',
    detail: 'Thermal slip prints above the stove with live preparation timers.',
    Icon: UtensilsCrossed,
    x: 'mid',
  },
  {
    id: 'counter',
    title: 'Billing Counter',
    tool: 'Offline GST & Printers',
    detail: 'Prints 58mm/80mm GST bills and works offline for up to 5 hours.',
    Icon: Receipt,
    x: 'right',
  },
  {
    id: 'store',
    title: 'Pantry & Store',
    tool: 'Auto Stock & Recipes',
    detail: 'Paneer and butter deduct automatically per dish with low-stock alerts.',
    Icon: Package,
    x: 'left',
  },
  {
    id: 'staff',
    title: 'Staff & Khata',
    tool: 'Shifts & Credit Ledger',
    detail: 'Attendance, helper price locks, and WhatsApp Khata reminders.',
    Icon: BookOpen,
    x: 'mid',
  },
  {
    id: 'owner',
    title: 'Owner Desk',
    tool: '19 Reports & Multi-Branch',
    detail: 'Compare all outlets together and export PDF/Excel in one tap.',
    Icon: Building2,
    x: 'right',
  },
];

function Idea2Blueprint() {
  const [activeZone, setActiveZone] = useState('floor');
  const current = ZONES.find((z) => z.id === activeZone) || ZONES[0];

  return (
    <div className="uq-card uq-blueprint">
      <div className="uq-blueprint__head">
        <span className="uq-eyebrow">Your Restaurant Map</span>
        <span>Tap any room to see what RestroRaj runs there</span>
      </div>

      <div className="uq-blueprint__map">
        {ZONES.map(({ id, title, tool, Icon }) => {
          const isActive = id === activeZone;
          return (
            <button
              key={id}
              type="button"
              className={`uq-room ${isActive ? 'is-active' : ''}`}
              onClick={() => setActiveZone(id)}
            >
              <span className="uq-room__icon" aria-hidden="true">
                <Icon size={16} />
              </span>
              <strong>{title}</strong>
              <small>{tool}</small>
            </button>
          );
        })}
      </div>

      <div className="uq-blueprint__foot" aria-live="polite">
        <strong>{current.title} → {current.tool}:</strong> {current.detail}
      </div>
    </div>
  );
}

/* Unique Idea 3: 3 People, 1 Live App (Waiter · Chef · Owner) */
function Idea3ThreeRoles() {
  const [step, setStep] = useState(1);

  const roles = [
    {
      role: 'Waiter',
      device: 'Phone',
      Icon: UserCheck,
      state: step === 0 ? 'Takes Table 4 QR order' : 'Order sent · Serving',
      badge: 'Helper View',
    },
    {
      role: 'Chef',
      device: 'Kitchen Screen',
      Icon: ChefHat,
      state: step === 0 ? 'Waiting for KOT' : step === 1 ? 'Cooking KOT #18' : 'Dish Ready',
      badge: 'Kitchen View',
    },
    {
      role: 'Owner',
      device: 'Counter & Mobile',
      Icon: Crown,
      state: step === 2 ? '₹13,240 · Stock −250g · Synced' : '₹12,400 · 3 Branches Live',
      badge: 'Owner View',
    },
  ];

  return (
    <div className="uq-card">
      <div className="uq-ripple-top">
        <div>
          <span className="uq-eyebrow">3 Roles · 1 Shared App</span>
          <strong>Everyone stays in sync without calling out</strong>
        </div>
        <div className="uq-step-pills">
          {['1. Order Placed', '2. Cooking', '3. Bill & Stock'].map((label, idx) => (
            <button
              key={label}
              type="button"
              className={`uq-step-pill ${step === idx ? 'is-active' : ''}`}
              onClick={() => setStep(idx)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="uq-roles-grid">
        {roles.map(({ role, device, state, badge, Icon }) => (
          <div key={role} className="uq-role-card">
            <div className="uq-role-card__top">
              <span className="uq-role-icon" aria-hidden="true">
                <Icon size={16} />
              </span>
              <span className="uq-role-badge">{badge}</span>
            </div>
            <strong>{role}</strong>
            <small>{device}</small>
            <div className="uq-role-state">{state}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Unique Idea 4: Magnetic Order Chain (From Table to Daily Report) */
const CHAIN_LINKS = [
  { step: '01', tool: 'QR Menu', text: 'Guest orders 2× Paneer Tikka from Table 4' },
  { step: '02', tool: 'Waiter Phone', text: 'Helper 1 taps Accept without seeing prices' },
  { step: '03', tool: 'Kitchen KOT', text: 'Slip #18 prints above the stove in 1 second' },
  { step: '04', tool: 'GST Bill', text: 'Counter prints ₹840 bill (works offline too)' },
  { step: '05', tool: 'Auto Stock', text: '250g Paneer deducts from pantry automatically' },
  { step: '06', tool: 'Khata & Staff', text: 'UPI/Khata entry & helper shift log updated' },
  { step: '07', tool: '19 Reports', text: 'Day cash & GST summary ready in PDF / Excel' },
  { step: '08', tool: 'All Branches', text: 'Owner sees all outlets updated in one login' },
];

function Idea4Chain() {
  const [completedCount, setCompletedCount] = useState(5);

  return (
    <div className="uq-card">
      <div className="uq-ripple-top">
        <div>
          <span className="uq-eyebrow">Connected Chain</span>
          <strong>Click any step to trace one order end-to-end</strong>
        </div>
        <span className="uq-chain-count tabular-nums">{completedCount} / 8 connected</span>
      </div>

      <div className="uq-chain-list">
        {CHAIN_LINKS.map((item, idx) => {
          const active = idx < completedCount;
          return (
            <button
              key={item.step}
              type="button"
              className={`uq-chain-row ${active ? 'is-active' : ''}`}
              onClick={() => setCompletedCount(idx + 1)}
            >
              <span className="uq-chain-num tabular-nums">
                {active ? <Check size={12} aria-hidden="true" /> : item.step}
              </span>
              <strong>{item.tool}</strong>
              <span className="uq-chain-text">{item.text}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

const IDEAS = [
  {
    id: 'idea-1',
    name: 'Idea 1 · One Action Ripples Everywhere',
    note: 'Shows how settling 1 bill updates all 8 parts of your restaurant at once.',
    Visual: Idea1Ripple,
  },
  {
    id: 'idea-2',
    name: 'Idea 2 · Interactive Restaurant Blueprint',
    note: 'Maps each tool directly to the physical room/area of a restaurant.',
    Visual: Idea2Blueprint,
  },
  {
    id: 'idea-3',
    name: 'Idea 3 · Waiter · Chef · Owner Live Sync',
    note: 'Shows 3 real roles working together on one shared app.',
    Visual: Idea3ThreeRoles,
  },
  {
    id: 'idea-4',
    name: 'Idea 4 · End-to-End Order Chain',
    note: 'Traces a single order across all 8 capabilities from QR scan to Multi-Branch.',
    Visual: Idea4Chain,
  },
];

export function StandaloneOneAppDemo() {
  useEffect(() => {
    document.title = 'Unique Visual Ideas · One App for Everything | RestroRaj';
  }, []);

  return (
    <div className="oa-page">
      <header className="oa-header">
        <div className="container oa-header__inner">
          <div className="oa-brand">
            <span className="oa-dot-live" aria-hidden="true" />
            <strong>RestroRaj</strong>
            <span className="oa-badge">Unique Ideas for &ldquo;One app for everything.&rdquo;</span>
          </div>
          <nav className="oa-nav" aria-label="Unique visual ideas">
            {IDEAS.map((o, idx) => (
              <a key={o.id} href={`#${o.id}`} className="oa-nav-pill">
                Idea {idx + 1}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        {IDEAS.map(({ id, name, note, Visual }, idx) => (
          <section
            key={id}
            id={id}
            className={`oa-section ${idx % 2 === 1 ? 'oa-section--alt' : ''}`}
          >
            <div className="container">
              <div className="oa-section__label">
                <strong>{name}</strong>
                <span>{note}</span>
              </div>

              <div className="oa-split">
                <div className="oa-visual-col">
                  <Visual />
                </div>
                <div className="oa-copy-col">
                  <h2>One app for everything.</h2>
                  <p>
                    Tables, kitchen slips, bills, stock, khata, staff and all your branches in one
                    place.
                  </p>
                  <span className="oa-fake-btn">See all features</span>
                </div>
              </div>
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}
