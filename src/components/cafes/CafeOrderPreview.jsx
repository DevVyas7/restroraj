import React, { useState } from 'react';
import { Coffee, Tag, Plus } from 'lucide-react';
import '../showcases/showcases.css';
import './CafeOrderPreview.css';

const cafeItems = [
  { id: 'cc', name: 'Cold Coffee', initials: 'cc', mark: 'veg', tag: 'Bestseller', base: 140 },
  { id: 'cap', name: 'Cappuccino', initials: 'cap', mark: 'veg', tag: 'Hot', base: 160 },
  { id: 'vp', name: 'Baked Veg Puff', initials: 'vp', mark: 'veg', tag: 'Snack', base: 70 },
];

const sizes = [
  { id: 'reg', label: 'Regular', delta: 0 },
  { id: 'lrg', label: 'Large', delta: 40 },
];

const addonList = [
  { id: 'shot', label: 'Extra shot', delta: 30 },
  { id: 'sugar', label: 'Less sugar', delta: 0 },
  { id: 'ice', label: 'Light ice', delta: 0 },
];

export function CafeOrderPreview() {
  const [selectedId, setSelectedId] = useState('cc');
  const [sizeId, setSizeId] = useState('reg');
  const [addons, setAddons] = useState(['sugar']);
  const [orderType, setOrderType] = useState('Takeaway');

  const item = cafeItems.find((i) => i.id === selectedId) || cafeItems[0];
  const size = sizes.find((s) => s.id === sizeId) || sizes[0];

  const toggleAddon = (id) => {
    setAddons((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const addonTotal = addonList
    .filter((a) => addons.includes(a.id))
    .reduce((sum, a) => sum + a.delta, 0);
  const total = item.base + size.delta + addonTotal;

  return (
    <div className="sc-shell" aria-label="Interactive café sizes and add-ons preview">
      <div className="sc-topbar sc-topbar--light">
        <span className="sc-topbar__label sc-topbar__label--dark">
          <Coffee size={14} aria-hidden="true" />
          Quick Café Order (Sample)
        </span>
        <div className="cafe-mode-toggle" role="tablist" aria-label="Order type">
          {['Takeaway', 'Dine-in'].map((type) => (
            <button
              key={type}
              type="button"
              role="tab"
              aria-selected={orderType === type}
              className={orderType === type ? 'is-active' : ''}
              onClick={() => setOrderType(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="cafe-preview-body">
        <div className="cafe-items-strip">
          {cafeItems.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`cafe-item-pill ${selectedId === c.id ? 'is-active' : ''}`}
              onClick={() => setSelectedId(c.id)}
            >
              <span className="cafe-item-pill__top">
                <i className="veg-dot" aria-hidden="true" />
                <span className="cafe-initials">{c.initials}</span>
              </span>
              <strong>{c.name}</strong>
              <span className="tabular-nums cafe-price">₹{c.base}</span>
            </button>
          ))}
        </div>

        <div className="cafe-option-group">
          <span className="cafe-option-label">Size (sample options)</span>
          <div className="cafe-chip-group">
            {sizes.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`cafe-opt-btn ${sizeId === s.id ? 'is-active' : ''}`}
                onClick={() => setSizeId(s.id)}
              >
                {s.label} {s.delta > 0 && <em className="tabular-nums">+₹{s.delta}</em>}
              </button>
            ))}
          </div>
        </div>

        <div className="cafe-option-group">
          <span className="cafe-option-label">Add-ons &amp; preparation notes</span>
          <div className="cafe-chip-group">
            {addonList.map((a) => {
              const active = addons.includes(a.id);
              return (
                <button
                  key={a.id}
                  type="button"
                  aria-pressed={active}
                  className={`cafe-opt-btn ${active ? 'is-active' : ''}`}
                  onClick={() => toggleAddon(a.id)}
                >
                  <Plus size={11} aria-hidden="true" />
                  {a.label} {a.delta > 0 && <em className="tabular-nums">+₹{a.delta}</em>}
                </button>
              );
            })}
          </div>
        </div>

        <div className="cafe-summary-bar">
          <div>
            <span className="cafe-summary-meta">
              <Tag size={11} aria-hidden="true" />
              {orderType} · {item.name} ({size.label})
            </span>
            <span className="cafe-summary-sub">
              {addons.length > 0
                ? addons.map((id) => addonList.find((x) => x.id === id)?.label).join(', ')
                : 'No add-ons selected'}
            </span>
          </div>
          <strong className="tabular-nums cafe-summary-total">₹{total}</strong>
        </div>
      </div>

      <div className="sc-footer-note">
        Illustrative café order preview · Sample menu items &amp; amounts
      </div>
    </div>
  );
}
