import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Bell } from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import './Step2Visuals.css';

const KHATA_CUSTOMERS = [
  { name: 'Customer A', days: '12 days', due: '₹1,200', warn: false },
  { name: 'Customer B', days: '5 days', due: '₹850', warn: false },
  { name: 'Customer C', days: '34 days', due: '₹2,400', warn: true },
];

export function KhataVisual() {
  const wrapRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [inView, setInView] = useState(false);
  const [showPopup, setShowPopup] = useState(reducedMotion);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setShowPopup(true);
      return undefined;
    }
    if (!inView) return undefined;
    const timer = window.setInterval(() => {
      setShowPopup((prev) => !prev);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [inView, reducedMotion]);

  return (
    <figure
      ref={wrapRef}
      className="s2-figure"
      aria-label="Khata ledger showing Customer A ₹1,200 (12 days), Customer B ₹850 (5 days), Customer C ₹2,400 (34 days), total due ₹4,450, and a reminder popup"
    >
      <div className="s2-shell">
        <div className="s2-topbar">
          <span className="s2-topbar__title s2-topbar__title--dark">
            <BookOpen size={15} aria-hidden="true" />
            <span>Khata Ledger</span>
          </span>
          <span className="s2-khata-total tabular-nums">Total due: ₹4,450</span>
        </div>

        <div className="s2-khata-body">
          <ul className="s2-khata-list">
            {KHATA_CUSTOMERS.map((c) => (
              <li key={c.name} className={`s2-khata-row ${c.warn ? 'is-overdue' : ''}`}>
                <div className="s2-khata-row__left">
                  <strong>{c.name}</strong>
                  <span>{c.days}</span>
                </div>
                <strong className="s2-khata-amt tabular-nums">{c.due}</strong>
              </li>
            ))}
          </ul>

          {/* Dedicated non-overlapping slot for the reminder popup */}
          <div className={`s2-khata-popup ${showPopup ? 'is-visible' : ''}`} role="status" aria-live="polite">
            <Bell size={15} aria-hidden="true" />
            <span>Reminder sent to Customer C for ₹2,400</span>
          </div>
        </div>
      </div>
    </figure>
  );
}
