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
  ArrowRight,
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

        <div className="oac-arrow" aria-hidden="true">
          <ArrowRight size={18} />
        </div>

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
    </figure>
  );
}
