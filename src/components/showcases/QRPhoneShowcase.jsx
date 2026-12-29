import React, { useEffect, useRef, useState } from 'react';
import {
  QrCode,
  ShoppingBag,
  CheckCircle2,
  Plus,
  ScanLine,
  Bell,
  Receipt,
  UserCheck,
  ChefHat,
  ArrowRight,
} from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import './showcases.css';

const qrSteps = [
  { key: 'scan', label: '1. Scan QR' },
  { key: 'menu', label: '2. Browser Menu' },
  { key: 'cart', label: '3. Order & Actions' },
  { key: 'routing', label: '4. Helper Alert' },
  { key: 'confirmed', label: '5. Staff Confirms' },
  { key: 'service', label: '6. Call / Bill' },
];

export function QRPhoneShowcase() {
  const reducedMotion = usePrefersReducedMotion();
  const [stepIdx, setStepIdx] = useState(3);
  const [helperEscalated, setHelperEscalated] = useState(false);
  const [serviceAction, setServiceAction] = useState('bill');
  const [active, setActive] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (reducedMotion || !ref.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold: 0.35 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    if (!active) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => (prev + 1) % qrSteps.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [active]);

  useEffect(() => {
    if (qrSteps[stepIdx].key !== 'routing' || !active || reducedMotion) return;
    setHelperEscalated(false);
    const t = window.setTimeout(() => setHelperEscalated(true), 1300);
    return () => window.clearTimeout(t);
  }, [stepIdx, active, reducedMotion]);

  const step = qrSteps[stepIdx].key;

  return (
    <div ref={ref} className="qr-showcase">
      <div className="qr-phone" aria-label="Illustrative smartphone QR ordering workflow">
        <div className="qr-phone__notch" aria-hidden="true" />

        {step === 'scan' && (
          <div className="qr-screen qr-screen--scan" key="scan">
            <span className="qr-eyebrow">No app · No login required</span>
            <div className="qr-viewfinder">
              <QrCode size={82} strokeWidth={1.6} aria-hidden="true" />
              <div className="qr-scan-beam" aria-hidden="true" />
            </div>
            <div className="qr-scan-hint">
              <ScanLine size={14} aria-hidden="true" />
              <span>Opens Table 07 menu in browser</span>
            </div>
          </div>
        )}

        {(step === 'menu' || step === 'cart') && (
          <div className="qr-screen" key={step}>
            <div className="qr-head">
              <div>
                <span className="qr-eyebrow">Browser Menu · No Login</span>
                <strong>Table 07 · Main Hall</strong>
              </div>
              <span className="qr-head__badge">
                <QrCode size={14} aria-hidden="true" />
              </span>
            </div>

            {/* Guest quick actions: Call Staff / Request Bill */}
            <div className="qr-quick-actions" aria-label="Guest table actions">
              <button
                type="button"
                className="qr-quick-btn"
                onClick={() => {
                  setActive(false);
                  setServiceAction('staff');
                  setStepIdx(5);
                }}
              >
                <Bell size={11} aria-hidden="true" />
                Call Staff
              </button>
              <button
                type="button"
                className="qr-quick-btn"
                onClick={() => {
                  setActive(false);
                  setServiceAction('bill');
                  setStepIdx(5);
                }}
              >
                <Receipt size={11} aria-hidden="true" />
                Ask for Bill
              </button>
            </div>

            <div className="qr-cats" aria-hidden="true">
              <span className="is-active">Popular</span>
              <span>Starters</span>
              <span>Mains</span>
              <span>Drinks</span>
            </div>

            <div className="qr-items">
              <div className={`qr-item ${step === 'cart' ? 'is-selected' : ''}`}>
                <div>
                  <i className="veg-dot" aria-hidden="true" />
                  <strong>Veg Hakka Noodles</strong>
                  <span className="tabular-nums">₹220</span>
                </div>
                {step === 'cart' ? (
                  <span className="qr-qty tabular-nums">− 1 +</span>
                ) : (
                  <span className="qr-add">
                    <Plus size={11} aria-hidden="true" /> Add
                  </span>
                )}
              </div>

              <div className="qr-item">
                <div>
                  <i className="veg-dot" aria-hidden="true" />
                  <strong>Cold Coffee (Classic)</strong>
                  <span className="tabular-nums">₹140</span>
                </div>
                {step === 'cart' ? (
                  <span className="qr-qty tabular-nums">− 2 +</span>
                ) : (
                  <span className="qr-add">
                    <Plus size={11} aria-hidden="true" /> Add
                  </span>
                )}
              </div>
            </div>

            {step === 'cart' ? (
              <div className="qr-cart-bar">
                <span>
                  <ShoppingBag size={13} aria-hidden="true" />
                  <span className="tabular-nums">3 items · ₹500</span>
                </span>
                <strong>Send Order →</strong>
              </div>
            ) : (
              <div className="qr-mini-note">
                Sample menu · Opens directly in phone browser
              </div>
            )}
          </div>
        )}

        {step === 'routing' && (
          <div className="qr-screen qr-screen--routing" key="routing">
            <span className="qr-eyebrow">One Helper at a Time</span>
            <strong className="qr-route-title">Awaiting Staff Response</strong>
            <p className="qr-route-sub">
              Order goes to one helper first and moves to the next if nobody responds.
            </p>

            <div className="qr-route-list">
              <div className={`qr-route-card ${!helperEscalated ? 'is-active' : 'is-missed'}`}>
                <UserCheck size={15} aria-hidden="true" />
                <div>
                  <strong>Helper 1 (Sample)</strong>
                  <span>{helperEscalated ? 'No response · Escalated' : 'Alerted · Waiting…'}</span>
                </div>
              </div>

              <div className="qr-route-arrow" aria-hidden="true">
                <ArrowRight size={13} />
              </div>

              <div className={`qr-route-card ${helperEscalated ? 'is-active' : ''}`}>
                <UserCheck size={15} aria-hidden="true" />
                <div>
                  <strong>Helper 2 (Sample)</strong>
                  <span>{helperEscalated ? 'Alerted · Reviewing order' : 'Next in queue'}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="qr-inline-toggle"
              onClick={() => {
                setActive(false);
                setHelperEscalated((e) => !e);
              }}
            >
              {helperEscalated ? 'Show Helper 1 First' : 'Simulate No Response → Next'}
            </button>
          </div>
        )}

        {step === 'confirmed' && (
          <div className="qr-screen qr-screen--done" key="confirmed">
            <span className="qr-done-icon" aria-hidden="true">
              <CheckCircle2 size={34} />
            </span>
            <strong>Staff Confirmed Order</strong>
            <p>Only after staff confirmation is the ticket forwarded to the kitchen.</p>
            <div className="qr-done-card">
              <div className="qr-kitchen-badge">
                <ChefHat size={13} aria-hidden="true" />
                <span>Sent to Kitchen · KOT #17 (Sample)</span>
              </div>
              <div>
                <span>1× Veg Hakka Noodles</span>
                <span className="tabular-nums">₹220</span>
              </div>
              <div>
                <span>2× Cold Coffee</span>
                <span className="tabular-nums">₹280</span>
              </div>
              <div className="qr-done-total">
                <span>Subtotal (sample)</span>
                <span className="tabular-nums">₹500</span>
              </div>
            </div>
          </div>
        )}

        {step === 'service' && (
          <div className="qr-screen qr-screen--done" key="service">
            <span className="qr-done-icon" aria-hidden="true">
              {serviceAction === 'staff' ? <Bell size={34} /> : <Receipt size={34} />}
            </span>
            <strong>
              {serviceAction === 'staff' ? 'Staff Called' : 'Bill Requested'}
            </strong>
            <p>
              {serviceAction === 'staff'
                ? 'Table 07 sent a help alert to an available helper.'
                : 'Table 07 requested the bill / asked to pay at the table.'}
            </p>
            <div className="qr-service-switch">
              <button
                type="button"
                className={serviceAction === 'staff' ? 'is-active' : ''}
                onClick={() => {
                  setActive(false);
                  setServiceAction('staff');
                }}
              >
                <Bell size={12} aria-hidden="true" /> Call Staff
              </button>
              <button
                type="button"
                className={serviceAction === 'bill' ? 'is-active' : ''}
                onClick={() => {
                  setActive(false);
                  setServiceAction('bill');
                }}
              >
                <Receipt size={12} aria-hidden="true" /> Ask for Bill
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Step selector strip */}
      <div className="qr-stepper" role="tablist" aria-label="QR ordering steps">
        {qrSteps.map((s, idx) => (
          <button
            key={s.key}
            type="button"
            role="tab"
            aria-selected={idx === stepIdx}
            className={`qr-step-pill ${idx === stepIdx ? 'is-active' : ''}`}
            onClick={() => {
              setActive(false);
              setStepIdx(idx);
            }}
          >
            {s.label}
          </button>
        ))}
      </div>
      <span className="qr-caption">Illustrative workflow simulation · Sample menu data</span>
    </div>
  );
}
