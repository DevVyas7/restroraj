import React, { useState } from 'react';
import { CalendarDays, UtensilsCrossed } from 'lucide-react';
import '../showcases/showcases.css';
import './featurePreviews.css';

const eventSteps = [
  { step: 'Quotation', detail: 'Sample 60-guest party menu · ₹24,000 estimate' },
  { step: 'Advance', detail: 'Advance entry recorded · ₹8,000 (sample)' },
  { step: 'Kitchen List', detail: 'Combined prep quantities generated for event day' },
  { step: 'Final Bill', detail: 'Balance bill issued after event completion' },
];

const tiffinLists = {
  lunch: [
    { name: 'Subscriber A (Sample)', plan: 'Monthly Veg · 1 Tiffin', note: 'No onion' },
    { name: 'Subscriber B (Sample)', plan: 'Weekly Jain · 2 Tiffins', note: 'Extra roti' },
    { name: 'Subscriber C (Sample)', plan: 'Monthly Full · 1 Tiffin', note: 'Office drop' },
  ],
  dinner: [
    { name: 'Subscriber A (Sample)', plan: 'Monthly Veg · 1 Tiffin', note: 'Less spicy' },
    { name: 'Subscriber D (Sample)', plan: 'Weekly Regular · 1 Tiffin', note: 'Home drop' },
  ],
};

export function BulkTiffinPreview() {
  const [tab, setTab] = useState('bulk');
  const [meal, setMeal] = useState('lunch');

  return (
    <div className="sc-shell" aria-label="Illustrative bulk orders and tiffin preview">
      <div className="sc-topbar sc-topbar--light">
        <div className="fp-tabs fp-tabs--compact" role="tablist" aria-label="Mode">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'bulk'}
            className={`fp-tab ${tab === 'bulk' ? 'is-active' : ''}`}
            onClick={() => setTab('bulk')}
          >
            <CalendarDays size={12} aria-hidden="true" />
            Parties &amp; Events
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'tiffin'}
            className={`fp-tab ${tab === 'tiffin' ? 'is-active' : ''}`}
            onClick={() => setTab('tiffin')}
          >
            <UtensilsCrossed size={12} aria-hidden="true" />
            Tiffin Lists
          </button>
        </div>
        <span className="sc-tag">Sample data</span>
      </div>

      <div className="fp-body">
        {tab === 'bulk' ? (
          <div className="bulk-steps">
            {eventSteps.map((s, i) => (
              <div key={s.step} className="bulk-step">
                <span className="bulk-step__num tabular-nums">0{i + 1}</span>
                <div>
                  <strong>{s.step}</strong>
                  <span>{s.detail}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="tiffin-wrap">
            <div className="tiffin-switch" role="tablist" aria-label="Meal session">
              <button
                type="button"
                role="tab"
                aria-selected={meal === 'lunch'}
                className={meal === 'lunch' ? 'is-active' : ''}
                onClick={() => setMeal('lunch')}
              >
                Lunch ({tiffinLists.lunch.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={meal === 'dinner'}
                className={meal === 'dinner' ? 'is-active' : ''}
                onClick={() => setMeal('dinner')}
              >
                Dinner ({tiffinLists.dinner.length})
              </button>
            </div>
            <ul className="tiffin-list">
              {tiffinLists[meal].map((sub) => (
                <li key={sub.name}>
                  <div>
                    <strong>{sub.name}</strong>
                    <span>{sub.plan}</span>
                  </div>
                  <span className="sc-tag">{sub.note}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="sc-footer-note">
        Illustrative bulk order &amp; tiffin workflow · Placeholder subscribers &amp; figures
      </div>
    </div>
  );
}
