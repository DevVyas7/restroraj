import React, { useState } from 'react';
import { QrCode, CheckCircle2, Smartphone, Banknote, CreditCard, BookOpen } from 'lucide-react';
import './showcases.css';

const billItems = [
  { name: 'Paneer Tikka Masala', qty: 2, amt: 560 },
  { name: 'Garlic Butter Naan', qty: 4, amt: 240 },
  { name: 'Dal Tadka (Half)', qty: 1, amt: 180 },
  { name: 'Masala Chaas', qty: 2, amt: 120 },
];

const modes = [
  { id: 'upi', label: 'UPI', icon: Smartphone },
  { id: 'cash', label: 'Cash', icon: Banknote },
  { id: 'card', label: 'Card', icon: CreditCard },
  { id: 'khata', label: 'Khata', icon: BookOpen },
];

export function BillingReceiptShowcase() {
  const [mode, setMode] = useState('upi');
  const [paid, setPaid] = useState(true);

  const subtotal = 1100;
  const cgst = 27.5;
  const sgst = 27.5;
  const total = 1155;

  return (
    <div className="sc-shell" aria-label="Interactive GST bill and payment preview">
      <div className="sc-topbar sc-topbar--light">
        <span className="sc-topbar__label sc-topbar__label--dark">
          Bill Layout Preview · INV-1048 (Sample)
        </span>
        <span className="sc-status-pill sc-status-pill--ok">
          {paid ? 'Recorded (Demo)' : 'Pending (Demo)'}
        </span>
      </div>

      <div className="bill-layout">
        {/* Thermal receipt paper */}
        <div className="receipt-card">
          <div className="receipt-head">
            <strong>RestroRaj Demo Outlet</strong>
            <span>Table T2 · Dine-in · GST Sample</span>
          </div>

          <ul className="receipt-lines">
            {billItems.map((item) => (
              <li key={item.name}>
                <span>
                  <em>{item.qty}×</em> {item.name}
                </span>
                <span className="tabular-nums">₹{item.amt.toFixed(2)}</span>
              </li>
            ))}
          </ul>

          <div className="receipt-totals">
            <div>
              <span>Subtotal</span>
              <span className="tabular-nums">₹{subtotal.toFixed(2)}</span>
            </div>
            <div>
              <span>CGST (2.5% example rate)</span>
              <span className="tabular-nums">₹{cgst.toFixed(2)}</span>
            </div>
            <div>
              <span>SGST (2.5% example rate)</span>
              <span className="tabular-nums">₹{sgst.toFixed(2)}</span>
            </div>
            <div className="receipt-grand">
              <span>Total (Sample)</span>
              <span className="tabular-nums">₹{total.toFixed(2)}</span>
            </div>
          </div>

          {paid && (
            <div className="receipt-stamp">
              <CheckCircle2 size={14} aria-hidden="true" />
              {mode.toUpperCase()} RECORDED (DEMO)
            </div>
          )}
        </div>

        {/* Payment mode panel */}
        <div className="pay-panel">
          <div className="sc-subhead">
            <span>Select Payment Mode</span>
          </div>
          <div className="pay-modes" role="radiogroup" aria-label="Payment mode">
            {modes.map((m) => {
              const Icon = m.icon;
              const isSelected = mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  className={`pay-mode-btn ${isSelected ? 'is-active' : ''}`}
                  onClick={() => {
                    setMode(m.id);
                    setPaid(true);
                  }}
                >
                  <Icon size={15} aria-hidden="true" />
                  {m.label}
                </button>
              );
            })}
          </div>

          {mode === 'upi' ? (
            <div className="upi-box">
              <span className="upi-box__qr" aria-hidden="true">
                <QrCode size={62} strokeWidth={1.6} />
              </span>
              <div>
                <strong>UPI QR Placeholder (Visual Only)</strong>
                <p className="tabular-nums">Example amount: ₹{total.toFixed(2)}</p>
                <span className="upi-box__note">No live payment gateway connected</span>
              </div>
            </div>
          ) : (
            <div className="mode-note">
              <strong>
                {mode === 'cash' && 'Cash Payment Mode (Simulated)'}
                {mode === 'card' && 'Card Payment Mode (Simulated)'}
                {mode === 'khata' && 'Khata Entry Mode (Simulated)'}
              </strong>
              <p className="tabular-nums">
                Illustrative recording of ₹{total.toFixed(2)} linked to sample bill #1048.
              </p>
            </div>
          )}

          <button
            type="button"
            className="pay-toggle-btn"
            onClick={() => setPaid((p) => !p)}
          >
            {paid ? 'Preview Pending State' : 'Preview Recorded State'}
          </button>
        </div>
      </div>

      <div className="sc-footer-note">
        Illustrative invoice simulation · Example GST rates only · No live payment integration
      </div>
    </div>
  );
}
