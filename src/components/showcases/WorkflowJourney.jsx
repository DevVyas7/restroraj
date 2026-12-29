import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ClipboardList,
  Printer,
  Flame,
  Receipt,
  Check,
  ChefHat,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import './showcases.css';

gsap.registerPlugin(ScrollTrigger);

const stages = [
  {
    step: '01',
    key: 'order',
    title: 'Customer Order',
    short: 'Order',
    icon: ClipboardList,
    summary:
      'Captains enter items on a device, or staff confirm guest QR requests first. Modifiers attach cleanly to Order #1048 before reaching the kitchen.',
    pill: 'Table T4 · Order captured',
  },
  {
    step: '02',
    key: 'kitchen',
    title: 'Kitchen',
    short: 'Kitchen',
    icon: Printer,
    summary:
      'Once confirmed, the order appears as a KOT slip or screen alert for kitchen staff so cooking starts with clear instructions.',
    pill: 'KOT #18 · Sent to kitchen',
  },
  {
    step: '03',
    key: 'prep',
    title: 'Food Preparation',
    short: 'Cooking',
    icon: Flame,
    summary:
      'Kitchen staff track active tickets and mark items preparing or ready, keeping floor service coordinated without paper slip confusion.',
    pill: 'In progress · Illustrative timer',
  },
  {
    step: '04',
    key: 'billing',
    title: 'Billing',
    short: 'Billing',
    icon: Receipt,
    summary:
      'Prepare a tax-formatted bill with sample CGST/SGST breakdown lines, record the payment mode (UPI, Cash, Card, or Khata), and close the table.',
    pill: 'Bill #1048 · Preview layout',
  },
];

export function WorkflowJourney() {
  const wrapperRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [progress, setProgress] = useState(0.25);

  useEffect(() => {
    if (reducedMotion || !wrapperRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: 'top 62%',
        end: 'bottom 58%',
        scrub: 0.25,
        onUpdate: (self) => {
          const p = self.progress;
          setProgress(Math.max(0.08, p));
          const idx = Math.min(stages.length - 1, Math.floor(p * stages.length));
          setActiveIdx(idx);
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const current = stages[activeIdx];
  const tokenLeft = `${(activeIdx / (stages.length - 1)) * 100}%`;

  return (
    <div ref={wrapperRef} className="journey-grid">
      {/* Left: Vertical progress rail & clickable stages */}
      <div className="journey-steps">
        <div className="journey-rail" aria-hidden="true">
          <div
            className="journey-rail__fill"
            style={{ transform: `scaleY(${progress})` }}
          />
        </div>

        <ol className="journey-list">
          {stages.map((stage, i) => {
            const Icon = stage.icon;
            const isActive = i === activeIdx;
            const isDone = i < activeIdx;
            return (
              <li key={stage.key}>
                <button
                  type="button"
                  className={`journey-step ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}`}
                  onClick={() => {
                    setActiveIdx(i);
                    setProgress((i + 1) / stages.length);
                  }}
                >
                  <span className="journey-step__marker">
                    {isDone ? <Check size={14} /> : <span className="tabular-nums">{stage.step}</span>}
                  </span>
                  <span className="journey-step__body">
                    <span className="journey-step__title-row">
                      <Icon size={16} aria-hidden="true" />
                      <strong>{stage.title}</strong>
                    </span>
                    <span className="journey-step__desc">{stage.summary}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Right: Sticky animated stage card */}
      <div className="journey-stage-wrap">
        <div className="sc-shell journey-stage">
          <div className="sc-topbar sc-topbar--light">
            <span className="sc-topbar__label sc-topbar__label--dark">
              Order #1048 · Table T4
            </span>
            <span className="sc-status-pill sc-status-pill--ok">
              <i className="sc-pulse-dot is-live is-teal" aria-hidden="true" />
              {current.pill}
            </span>
          </div>

          {/* Animated order token pipeline */}
          <div className="order-track" aria-label="Order workflow stages">
            <div className="order-track__line" aria-hidden="true">
              <div
                className="order-track__fill"
                style={{ width: tokenLeft }}
              />
              <span className="order-track__token" style={{ left: tokenLeft }}>
                #1048
              </span>
            </div>
            <div className="order-track__nodes">
              {stages.map((s, i) => (
                <button
                  key={s.key}
                  type="button"
                  className={`order-node ${i <= activeIdx ? 'is-reached' : ''} ${i === activeIdx ? 'is-current' : ''}`}
                  onClick={() => {
                    setActiveIdx(i);
                    setProgress((i + 1) / stages.length);
                  }}
                >
                  <span className="order-node__dot" />
                  <span className="order-node__label">{s.short}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Stage-specific live visual */}
          <div className="journey-canvas" key={current.key}>
            {current.key === 'order' && (
              <div className="j-panel">
                <div className="sc-subhead">
                  <span>Capturing Dine-in Order</span>
                  <span className="sc-tag">Table T4 · 3 guests</span>
                </div>
                <div className="j-items">
                  <div className="j-item">
                    <span><em>2×</em> Paneer Tikka Masala</span>
                    <span className="j-chip">Less spicy</span>
                  </div>
                  <div className="j-item">
                    <span><em>4×</em> Garlic Butter Naan</span>
                    <span className="j-chip">Crispy</span>
                  </div>
                  <div className="j-item">
                    <span><em>2×</em> Masala Chaas</span>
                    <span className="j-chip">Serve first</span>
                  </div>
                </div>
                <div className="j-footer-action">
                  <span className="j-btn j-btn--primary">
                    Send Order to Kitchen
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </div>
            )}

            {current.key === 'kitchen' && (
              <div className="j-panel">
                <div className="sc-subhead">
                  <span>KOT #18 Dispatched</span>
                  <span className="sc-tag">2 Stations</span>
                </div>
                <div className="j-kot-grid">
                  <div className="j-kot-card">
                    <div className="j-kot-card__head">
                      <ChefHat size={14} aria-hidden="true" />
                      <strong>Tandoor &amp; Mains</strong>
                    </div>
                    <p>2× Paneer Tikka Masala</p>
                    <p>4× Garlic Butter Naan</p>
                    <span className="j-kot-note">Note: Less spicy · Crispy</span>
                  </div>
                  <div className="j-kot-card">
                    <div className="j-kot-card__head">
                      <Printer size={14} aria-hidden="true" />
                      <strong>Beverage Counter</strong>
                    </div>
                    <p>2× Masala Chaas</p>
                    <span className="j-kot-note">Priority: Serve first</span>
                  </div>
                </div>
              </div>
            )}

            {current.key === 'prep' && (
              <div className="j-panel">
                <div className="sc-subhead">
                  <span>Live Cooking Progress</span>
                  <span className="sc-tag">
                    <Clock size={11} aria-hidden="true" /> 04:12 elapsed
                  </span>
                </div>
                <div className="j-prep-list">
                  <div className="j-prep-row">
                    <div>
                      <strong>2× Masala Chaas</strong>
                      <span>Served to table</span>
                    </div>
                    <span className="sc-status-pill sc-status-pill--ok">Ready</span>
                  </div>
                  <div className="j-prep-row">
                    <div>
                      <strong>2× Paneer Tikka Masala</strong>
                      <span>Main Kitchen</span>
                    </div>
                    <div className="j-progress-bar">
                      <div style={{ width: '78%' }} />
                    </div>
                  </div>
                  <div className="j-prep-row">
                    <div>
                      <strong>4× Garlic Butter Naan</strong>
                      <span>Tandoor Station</span>
                    </div>
                    <div className="j-progress-bar">
                      <div style={{ width: '56%' }} />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {current.key === 'billing' && (
              <div className="j-panel">
                <div className="sc-subhead">
                  <span>Sample Bill Layout · INV-1048</span>
                  <span className="sc-status-pill sc-status-pill--ok">
                    <Check size={12} aria-hidden="true" /> Preview · UPI
                  </span>
                </div>
                <div className="j-bill-lines">
                  <div>
                    <span>Items subtotal</span>
                    <span className="tabular-nums">₹920.00</span>
                  </div>
                  <div>
                    <span>CGST (2.5% example rate)</span>
                    <span className="tabular-nums">₹23.00</span>
                  </div>
                  <div>
                    <span>SGST (2.5% example rate)</span>
                    <span className="tabular-nums">₹23.00</span>
                  </div>
                  <div className="j-bill-total">
                    <span>Total (Sample)</span>
                    <span className="tabular-nums">₹966.00</span>
                  </div>
                </div>
                <div className="j-sync-note">
                  <Check size={13} aria-hidden="true" />
                  <span>Illustrative bill breakdown — configure tax rates per your requirements</span>
                </div>
              </div>
            )}
          </div>

          <div className="sc-footer-note">
            Scroll or click steps 01–04 · Illustrative workflow simulation · Sample order #1048
          </div>
        </div>
      </div>
    </div>
  );
}
