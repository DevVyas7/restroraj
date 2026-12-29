import React, { useState } from 'react';
import { BookOpen, Gift, Bell } from 'lucide-react';
import '../showcases/showcases.css';
import './featurePreviews.css';

const customers = [
  {
    id: 'c1',
    name: 'Regular Customer A',
    balance: '₹2,450',
    ageing: '0–7 days',
    points: '180 pts',
    occasion: 'Birthday: 14 Jan (sample)',
    entries: [
      { date: '26 Dec', note: 'Dinner bill (sample)', type: 'Credit', amt: '+₹850' },
      { date: '23 Dec', note: 'Part payment · UPI', type: 'Received', amt: '−₹1,200' },
      { date: '19 Dec', note: 'Lunch tiffin balance', type: 'Credit', amt: '+₹2,800' },
    ],
  },
  {
    id: 'c2',
    name: 'Regular Customer B',
    balance: '₹4,120',
    ageing: '8–30 days',
    points: '320 pts',
    occasion: 'Anniversary: 02 Feb (sample)',
    entries: [
      { date: '18 Dec', note: 'Family dinner bill', type: 'Credit', amt: '+₹2,120' },
      { date: '10 Dec', note: 'Office lunch order', type: 'Credit', amt: '+₹2,000' },
    ],
  },
];

export function KhataLedgerPreview() {
  const [selectedId, setSelectedId] = useState('c1');
  const customer = customers.find((c) => c.id === selectedId) || customers[0];

  return (
    <div className="sc-shell" aria-label="Illustrative khata ledger and loyalty preview">
      <div className="sc-topbar sc-topbar--light">
        <span className="sc-topbar__label sc-topbar__label--dark">
          <BookOpen size={14} aria-hidden="true" />
          Khata &amp; Customer Preview (Sample)
        </span>
        <span className="sc-status-pill sc-status-pill--ok">
          <Gift size={11} aria-hidden="true" />
          {customer.points}
        </span>
      </div>

      <div className="fp-body">
        <div className="fp-tabs" role="tablist" aria-label="Sample credit customers">
          {customers.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={c.id === selectedId}
              className={`fp-tab ${c.id === selectedId ? 'is-active' : ''}`}
              onClick={() => setSelectedId(c.id)}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="khata-summary">
          <div>
            <span>Due Balance</span>
            <strong className="tabular-nums">{customer.balance}</strong>
          </div>
          <div>
            <span>Ageing Bucket</span>
            <strong>{customer.ageing}</strong>
          </div>
          <div className="khata-occasion">
            <Bell size={12} aria-hidden="true" />
            <span>{customer.occasion}</span>
          </div>
        </div>

        <ul className="khata-entries">
          {customer.entries.map((entry) => (
            <li key={`${entry.date}-${entry.note}`}>
              <div>
                <strong>{entry.note}</strong>
                <span>{entry.date} · {entry.type}</span>
              </div>
              <span
                className={`tabular-nums khata-amt ${entry.type === 'Received' ? 'is-paid' : ''}`}
              >
                {entry.amt}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="sc-footer-note">
        Illustrative khata ledger · Placeholder names &amp; dummy balances only
      </div>
    </div>
  );
}
