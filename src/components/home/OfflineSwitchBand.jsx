import React, { useState } from 'react';
import { Wifi, WifiOff, RefreshCw, Check } from 'lucide-react';
import './homeVisuals.css';

const modes = [
  {
    key: 'online',
    label: 'Online',
    icon: Wifi,
    headline: 'Everything is synced',
    line: 'Orders, bills, and khata are saved on your device and backed up online.',
    pending: '0 waiting',
  },
  {
    key: 'offline',
    label: 'Internet cut',
    icon: WifiOff,
    headline: 'Keep billing normally',
    line: 'Take orders, print bills, and take payments. Nothing stops during dinner rush.',
    pending: '3 saved on device',
  },
  {
    key: 'back',
    label: 'Back online',
    icon: RefreshCw,
    headline: 'Sends automatically',
    line: 'As soon as internet returns, those 3 bills send cleanly with zero extra work.',
    pending: 'All sent',
  },
];

export function OfflineSwitchBand() {
  const [modeKey, setModeKey] = useState('offline');
  const current = modes.find((m) => m.key === modeKey) || modes[1];
  const Icon = current.icon;

  return (
    <div className="hv-offline-card">
      <div className="hv-offline-tabs" role="tablist" aria-label="Internet status">
        {modes.map((m) => (
          <button
            key={m.key}
            type="button"
            role="tab"
            aria-selected={modeKey === m.key}
            className={modeKey === m.key ? 'is-active' : ''}
            onClick={() => setModeKey(m.key)}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="hv-offline-state" key={modeKey}>
        <span className={`hv-offline-icon hv-offline-icon--${modeKey}`} aria-hidden="true">
          <Icon size={22} />
        </span>
        <div className="hv-offline-copy">
          <strong>{current.headline}</strong>
          <p>{current.line}</p>
        </div>
        <span className={`hv-offline-pill hv-offline-pill--${modeKey}`}>
          {modeKey !== 'offline' && <Check size={12} aria-hidden="true" />}
          {current.pending}
        </span>
      </div>
    </div>
  );
}
