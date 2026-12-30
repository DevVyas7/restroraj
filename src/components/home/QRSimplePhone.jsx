import React, { useState } from 'react';
import { QrCode, Utensils, Bell, Receipt } from 'lucide-react';
import './homeVisuals.css';

const actions = [
  { key: 'order', label: 'Order food', icon: Utensils, result: 'Goes to one helper first. Staff confirm before the kitchen.' },
  { key: 'staff', label: 'Call staff', icon: Bell, result: 'Alerts your floor team right away — no waving across the room.' },
  { key: 'bill', label: 'Ask for bill', icon: Receipt, result: 'Lets the counter know Table 4 is ready to pay.' },
];

export function QRSimplePhone() {
  const [picked, setPicked] = useState('order');
  const active = actions.find((a) => a.key === picked) || actions[0];

  return (
    <div className="hv-phone" aria-label="Simple guest phone menu">
      <div className="hv-phone__notch" aria-hidden="true" />
      <div className="hv-phone__head">
        <div>
          <span>No app · No login</span>
          <strong>Table 4 Menu</strong>
        </div>
        <QrCode size={18} aria-hidden="true" />
      </div>

      <div className="hv-phone__actions" role="tablist" aria-label="Guest options">
        {actions.map((a) => {
          const Icon = a.icon;
          return (
            <button
              key={a.key}
              type="button"
              role="tab"
              aria-selected={picked === a.key}
              className={picked === a.key ? 'is-active' : ''}
              onClick={() => setPicked(a.key)}
            >
              <Icon size={15} aria-hidden="true" />
              <span>{a.label}</span>
            </button>
          );
        })}
      </div>

      <p className="hv-phone__result" key={picked}>
        {active.result}
      </p>
    </div>
  );
}
