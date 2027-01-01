import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Check, MessageCircle, Send } from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import './Step2Visuals.css';

const KHATA_CUSTOMERS = [
  {
    id: 'A',
    initials: 'CA',
    name: 'Customer A',
    days: '12 days',
    due: '₹1,200',
    tone: 'sand',
    pct: 52,
  },
  {
    id: 'B',
    initials: 'CB',
    name: 'Customer B',
    days: '5 days',
    due: '₹850',
    tone: 'teal',
    pct: 28,
  },
  {
    id: 'C',
    initials: 'CC',
    name: 'Customer C',
    days: '34 days',
    due: '₹2,400',
    tone: 'red',
    pct: 92,
  },
];

export function KhataVisual() {
  const wrapRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [inView, setInView] = useState(false);
  const [userPicked, setUserPicked] = useState(false);
  const [cycle, setCycle] = useState(0);
  const [pressingId, setPressingId] = useState(null);
  const [activeId, setActiveId] = useState(reducedMotion ? 'C' : null);
  const [sentIds, setSentIds] = useState(() => (reducedMotion ? ['C'] : []));
  const [shownDue, setShownDue] = useState(reducedMotion ? 4450 : 0);
  const countedRef = useRef(reducedMotion);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setShownDue(4450);
      return undefined;
    }
    if (!inView || countedRef.current) return undefined;
    countedRef.current = true;

    const duration = 650;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      setShownDue(Math.round(4450 * p));
      if (p < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
    return undefined;
  }, [inView, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) {
      setActiveId('C');
      setSentIds(['C']);
      setPressingId(null);
      return undefined;
    }
    if (!inView || userPicked) return undefined;

    setPressingId(null);
    setActiveId(null);
    setSentIds([]);

    const pressTimer = window.setTimeout(() => {
      setPressingId('C');
    }, 600);

    const sendTimer = window.setTimeout(() => {
      setPressingId(null);
      setActiveId('C');
      setSentIds(['C']);
    }, 1050);

    const repeatTimer = window.setTimeout(() => {
      setCycle((c) => c + 1);
    }, 4200);

    return () => {
      window.clearTimeout(pressTimer);
      window.clearTimeout(sendTimer);
      window.clearTimeout(repeatTimer);
    };
  }, [inView, userPicked, cycle, reducedMotion]);

  const handleRemind = (id) => {
    setUserPicked(true);
    setPressingId(null);
    setActiveId(id);
    setSentIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const activeCustomer = KHATA_CUSTOMERS.find((c) => c.id === activeId) || null;

  return (
    <figure
      ref={wrapRef}
      className="s2-figure kh2-figure"
      aria-label="Khata ledger showing Total due ₹4,450 across three customers with Remind buttons and a phone preview showing the reminder message"
    >
      <div className="kh2-stage">
        {/* LEFT: Khata Card */}
        <div className="kh2-card">
          <div className="kh2-card__head">
            <span className="kh2-card__eyebrow">
              <BookOpen size={14} aria-hidden="true" />
              <span>Khata Ledger</span>
            </span>
            <div className="kh2-total-block">
              <span className="kh2-total-label">Total due</span>
              <strong className="kh2-total-amount tabular-nums">
                ₹{shownDue.toLocaleString('en-IN')}
              </strong>
            </div>
          </div>

          <ul className="kh2-list">
            {KHATA_CUSTOMERS.map((c) => {
              const isSent = sentIds.includes(c.id);
              const isPressing = pressingId === c.id;
              const isViewing = activeId === c.id;

              return (
                <li
                  key={c.id}
                  className={`kh2-row ${isViewing ? 'is-active' : ''}`}
                >
                  <div className="kh2-row__left">
                    <span className={`kh2-avatar kh2-avatar--${c.tone}`} aria-hidden="true">
                      {c.initials}
                    </span>
                    <div className="kh2-row__meta">
                      <div className="kh2-row__top">
                        <strong>{c.name}</strong>
                        <span className="kh2-amt tabular-nums">{c.due}</span>
                      </div>
                      <div className="kh2-row__age">
                        <span className="kh2-days">{c.days}</span>
                        <span className="kh2-age-track" aria-hidden="true">
                          <span
                            className={`kh2-age-fill kh2-age-fill--${c.tone}`}
                            style={{ width: `${c.pct}%` }}
                          />
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    className={`kh2-remind-btn${isPressing ? ' is-pressing' : ''}${
                      isSent ? ' is-sent' : ''
                    }`}
                    onClick={() => handleRemind(c.id)}
                  >
                    {isSent ? (
                      <>
                        <Check size={12} aria-hidden="true" />
                        <span>Reminder sent</span>
                      </>
                    ) : (
                      <>
                        <Send size={12} aria-hidden="true" />
                        <span>Remind</span>
                      </>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* RIGHT: Small overlapping phone */}
        <div className="kh2-phone" aria-live="polite">
          <div className="kh2-phone__bar">
            <MessageCircle size={13} aria-hidden="true" />
            <span>{activeCustomer ? activeCustomer.name : 'Reminder'}</span>
          </div>
          <div className="kh2-phone__screen">
            {activeCustomer ? (
              <div key={activeCustomer.id} className="kh2-bubble">
                <p>
                  Hello {activeCustomer.name}, {activeCustomer.due} is pending at our restaurant.
                  Please pay when convenient.
                </p>
                <span className="kh2-bubble__time">Delivered</span>
              </div>
            ) : (
              <div className="kh2-phone__empty">
                Tap Remind on any customer to send a reminder
              </div>
            )}
          </div>
        </div>
      </div>
    </figure>
  );
}
