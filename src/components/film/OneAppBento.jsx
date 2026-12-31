import React from 'react';
import {
  QrCode,
  UtensilsCrossed,
  Receipt,
  Package,
  BookOpen,
  Users,
  BarChart3,
  Building2,
  Calculator,
  FileText,
} from 'lucide-react';
import './film.css';

const APP_FEATURES = [
  { id: 'qr', name: 'QR Menu', highlight: 'Phone browser', Icon: QrCode },
  { id: 'kitchen', name: 'Kitchen', highlight: 'Live slips', Icon: UtensilsCrossed },
  { id: 'bills', name: 'GST Bills', highlight: 'Offline ready', Icon: Receipt },
  { id: 'stock', name: 'Stock', highlight: 'By recipe', Icon: Package },
  { id: 'khata', name: 'Khata', highlight: 'Digital ledger', Icon: BookOpen },
  { id: 'staff', name: 'Staff', highlight: 'Roles & shifts', Icon: Users },
  { id: 'reports', name: 'Reports', highlight: '19 ready', Icon: BarChart3 },
  { id: 'branches', name: 'All Branches', highlight: 'One login', Icon: Building2 },
];

export function OneAppBento() {
  return (
    <figure
      className="oac-fig"
      aria-label="Comparison showing paper slips, handwritten khata book, and manual calculator replaced by one RestroRaj app"
    >
      <div className="oac-compare">
        <div className="oac-old-desk">
          <span className="oac-label">The old way</span>

          <div className="oac-old-stack">
            <div className="oac-paper-slip">
              <div className="oac-paper-slip__head">
                <FileText size={13} aria-hidden="true" />
                <span>Paper slip</span>
              </div>
              <p>Handwritten slips that get lost in rush</p>
            </div>

            <div className="oac-khata-book">
              <div className="oac-khata-book__spine" aria-hidden="true" />
              <div className="oac-khata-book__page">
                <div className="oac-paper-slip__head">
                  <BookOpen size={13} aria-hidden="true" />
                  <span>Khata book</span>
                </div>
                <p>Handwritten balances &amp; missed follow-ups</p>
              </div>
            </div>

            <div className="oac-calc-card">
              <div className="oac-calc-meta">
                <Calculator size={14} aria-hidden="true" />
                <div>
                  <strong>Calculator</strong>
                  <span>Manual cash count at night</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="oac-transition" aria-hidden="true">
          {/* Desktop horizontal 3-into-1 funnel */}
          <svg
            className="oac-funnel oac-funnel--desktop"
            viewBox="0 0 88 180"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Base static tracks */}
            <path d="M 0 32 C 36 32, 34 90, 54 90" className="oac-funnel__base" />
            <path d="M 0 90 L 54 90" className="oac-funnel__base" />
            <path d="M 0 148 C 36 148, 34 90, 54 90" className="oac-funnel__base" />
            <path d="M 54 90 L 88 90" className="oac-funnel__base oac-funnel__base--out" />

            {/* Flowing animated streams */}
            <path d="M 0 32 C 36 32, 34 90, 54 90" className="oac-funnel__flow oac-funnel__flow--1" />
            <path d="M 0 90 L 54 90" className="oac-funnel__flow oac-funnel__flow--2" />
            <path d="M 0 148 C 36 148, 34 90, 54 90" className="oac-funnel__flow oac-funnel__flow--3" />
            <path d="M 54 90 L 88 90" className="oac-funnel__flow oac-funnel__flow--out" />

            {/* Merge node */}
            <circle cx="54" cy="90" r="11" className="oac-funnel__halo" />
            <circle cx="54" cy="90" r="6" className="oac-funnel__core" />
            <circle cx="84" cy="90" r="3" className="oac-funnel__tip" />
          </svg>

          {/* Mobile vertical 3-into-1 funnel */}
          <svg
            className="oac-funnel oac-funnel--mobile"
            viewBox="0 0 180 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M 32 0 C 32 22, 90 20, 90 34" className="oac-funnel__base" />
            <path d="M 90 0 L 90 34" className="oac-funnel__base" />
            <path d="M 148 0 C 148 22, 90 20, 90 34" className="oac-funnel__base" />
            <path d="M 90 34 L 90 56" className="oac-funnel__base oac-funnel__base--out" />

            <path d="M 32 0 C 32 22, 90 20, 90 34" className="oac-funnel__flow oac-funnel__flow--1" />
            <path d="M 90 0 L 90 34" className="oac-funnel__flow oac-funnel__flow--2" />
            <path d="M 148 0 C 148 22, 90 20, 90 34" className="oac-funnel__flow oac-funnel__flow--3" />
            <path d="M 90 34 L 90 56" className="oac-funnel__flow oac-funnel__flow--out" />

            <circle cx="90" cy="34" r="10" className="oac-funnel__halo" />
            <circle cx="90" cy="34" r="5.5" className="oac-funnel__core" />
            <circle cx="90" cy="53" r="3" className="oac-funnel__tip" />
          </svg>
        </div>

        <div className="oac-new-desk">
          <span className="oac-label oac-label--new">The new way with RestroRaj</span>

          <div className="oac-new-app">
            <div className="oac-new-app__bar">
              <strong>RestroRaj</strong>
              <span>One app</span>
            </div>
            <div className="oac-new-app__grid">
              {APP_FEATURES.map(({ id, name, highlight, Icon }) => (
                <div key={id} className="oac-new-app__item">
                  <span className="oac-new-app__icon" aria-hidden="true">
                    <Icon size={14} />
                  </span>
                  <div>
                    <strong>{name}</strong>
                    <span>{highlight}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
