import React, { useState } from 'react';
import { Sun, Moon, UtensilsCrossed, Truck } from 'lucide-react';
import '../showcases/showcases.css';
import './TiffinMealListPreview.css';

const sampleMeals = {
  lunch: [
    { id: 'l1', name: 'Customer A (Sample)', plan: 'Sample Plan 1', note: 'No onion', delivery: true },
    { id: 'l2', name: 'Customer B (Sample)', plan: 'Sample Plan 2', note: 'Extra roti', delivery: true },
    { id: 'l3', name: 'Customer C (Sample)', plan: 'Sample Plan 1', note: 'Pickup', delivery: false },
  ],
  dinner: [
    { id: 'd1', name: 'Customer A (Sample)', plan: 'Sample Plan 1', note: 'Less spicy', delivery: true },
    { id: 'd2', name: 'Customer D (Sample)', plan: 'Sample Plan 2', note: 'Regular', delivery: true },
  ],
};

export function TiffinMealListPreview() {
  const [session, setSession] = useState('lunch');
  const [deliveryOnly, setDeliveryOnly] = useState(false);

  const list = sampleMeals[session].filter((item) => !deliveryOnly || item.delivery);

  return (
    <div className="sc-shell" aria-label="Interactive sample lunch and dinner tiffin list">
      <div className="sc-topbar sc-topbar--dark">
        <span className="sc-topbar__label">
          <UtensilsCrossed size={14} aria-hidden="true" />
          Daily Tiffin Meal List (Sample)
        </span>
        <span className="sc-live-badge tabular-nums">{list.length} listed</span>
      </div>

      <div className="tiffin-prev-body">
        <div className="tiffin-prev-controls">
          <div className="tiffin-prev-tabs" role="tablist" aria-label="Meal session">
            <button
              type="button"
              role="tab"
              aria-selected={session === 'lunch'}
              className={session === 'lunch' ? 'is-active' : ''}
              onClick={() => setSession('lunch')}
            >
              <Sun size={13} aria-hidden="true" />
              Lunch ({sampleMeals.lunch.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={session === 'dinner'}
              className={session === 'dinner' ? 'is-active' : ''}
              onClick={() => setSession('dinner')}
            >
              <Moon size={13} aria-hidden="true" />
              Dinner ({sampleMeals.dinner.length})
            </button>
          </div>

          <button
            type="button"
            aria-pressed={deliveryOnly}
            className={`tiffin-filter-btn ${deliveryOnly ? 'is-active' : ''}`}
            onClick={() => setDeliveryOnly((v) => !v)}
          >
            <Truck size={12} aria-hidden="true" />
            Delivery only
          </button>
        </div>

        <ul className="tiffin-prev-list">
          {list.map((row) => (
            <li key={row.id} className="tiffin-prev-row">
              <div>
                <strong>{row.name}</strong>
                <span>{row.plan} · {row.note}</span>
              </div>
              <span className={`tiffin-type-pill ${row.delivery ? 'is-delivery' : ''}`}>
                {row.delivery ? 'Delivery' : 'Pickup'}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="sc-footer-note">
        Illustrative preview · Sample tiffin data · Not connected to a live backend
      </div>
    </div>
  );
}
