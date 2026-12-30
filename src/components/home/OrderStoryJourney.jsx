import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import './homeVisuals.css';

gsap.registerPlugin(ScrollTrigger);

const storySteps = [
  {
    num: '1',
    key: 'order',
    title: 'Order taken once',
    desc: 'Staff tap it in, or the guest scans the table QR code.',
    badge: 'Table 4 · Order entered',
  },
  {
    num: '2',
    key: 'kitchen',
    title: 'Kitchen sees it',
    desc: 'It prints as a kitchen slip or shows on the kitchen screen.',
    badge: 'Kitchen · Cooking now',
  },
  {
    num: '3',
    key: 'bill',
    title: 'Bill printed and paid',
    desc: 'Cash, UPI, card or khata — split if needed.',
    badge: 'GST bill · ₹840',
  },
  {
    num: '4',
    key: 'stock',
    title: 'Stock goes down by recipe',
    desc: 'Paneer and butter adjust automatically, so tonight’s count matches.',
    badge: 'Stock · Updated',
  },
];

function StageVisual({ stepKey }) {
  return (
    <div className="hv-frame hv-story-card">
      <div className="hv-head">
        <span className="hv-title-light">Table 4 · Sample meal</span>
        <span className="hv-chip-ok">
          {storySteps.find((s) => s.key === stepKey)?.badge}
        </span>
      </div>

      <div className="hv-story-body" key={stepKey}>
        {stepKey === 'order' && (
          <div className="hv-simple-list">
            <div className="hv-simple-row">
              <span><strong>2×</strong> Paneer Butter Masala</span>
              <span className="tabular-nums">₹560</span>
            </div>
            <div className="hv-simple-row">
              <span><strong>4×</strong> Butter Naan</span>
              <span className="tabular-nums">₹240</span>
            </div>
            <div className="hv-simple-total">
              <span>Items total (sample)</span>
              <span className="tabular-nums">₹800</span>
            </div>
          </div>
        )}

        {stepKey === 'kitchen' && (
          <div className="hv-kitchen-slip">
            <div className="hv-slip-head">
              <strong>KITCHEN SLIP · TABLE 4</strong>
              <span className="hv-waiting-tag">Waiting 2 min</span>
            </div>
            <p>2× Paneer Butter Masala <em>(less spicy)</em></p>
            <p>4× Butter Naan <em>(crispy)</em></p>
            <div className="hv-prep-bar">
              <div style={{ width: '68%' }} />
            </div>
          </div>
        )}

        {stepKey === 'bill' && (
          <div className="hv-simple-list">
            <div className="hv-simple-row">
              <span>Items subtotal</span>
              <span className="tabular-nums">₹800</span>
            </div>
            <div className="hv-simple-row">
              <span>CGST + SGST (sample)</span>
              <span className="tabular-nums">₹40</span>
            </div>
            <div className="hv-simple-total">
              <span>Bill total (sample)</span>
              <span className="tabular-nums">₹840</span>
            </div>
            <div className="hv-pay-pills">
              <span className="is-active">UPI</span>
              <span>Cash</span>
              <span>Card</span>
              <span>Khata</span>
            </div>
          </div>
        )}

        {stepKey === 'stock' && (
          <div className="hv-stock-lines">
            <div className="hv-stock-item">
              <div>
                <strong>Paneer</strong>
                <span className="tabular-nums">2.2 kg → 1.8 kg</span>
              </div>
              <div className="hv-mini-bar">
                <div style={{ width: '60%' }} />
              </div>
            </div>
            <div className="hv-stock-item">
              <div>
                <strong>Butter</strong>
                <span className="tabular-nums">1.4 kg → 1.2 kg</span>
              </div>
              <div className="hv-mini-bar">
                <div style={{ width: '48%' }} />
              </div>
            </div>
            <p className="hv-stock-caption">
              <Check size={13} aria-hidden="true" />
              Today’s sales and stock both reflect this meal.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function OrderStoryJourney() {
  const wrapRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [progress, setProgress] = useState(0.25);

  useEffect(() => {
    if (reducedMotion || !wrapRef.current) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: wrapRef.current,
        start: 'top 65%',
        end: 'bottom 60%',
        scrub: 0.25,
        onUpdate: (self) => {
          const p = self.progress;
          setProgress(Math.max(0.12, p));
          setActiveIdx(Math.min(storySteps.length - 1, Math.floor(p * storySteps.length)));
        },
      });
    }, wrapRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={wrapRef} className="hv-journey">
      <div className="hv-journey__left">
        <div className="hv-rail" aria-hidden="true">
          <div className="hv-rail__fill" style={{ transform: `scaleY(${progress})` }} />
        </div>
        <ol className="hv-steps">
          {storySteps.map((step, i) => {
            const isActive = i === activeIdx;
            const isDone = i < activeIdx;
            return (
              <li key={step.key}>
                <button
                  type="button"
                  className={`hv-step ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}`}
                  onClick={() => {
                    setActiveIdx(i);
                    setProgress((i + 1) / storySteps.length);
                  }}
                >
                  <span className="hv-step__num tabular-nums">
                    {isDone ? <Check size={13} /> : step.num}
                  </span>
                  <span className="hv-step__text">
                    <strong>{step.title}</strong>
                    <span>{step.desc}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="hv-journey__right">
        <StageVisual stepKey={storySteps[activeIdx].key} />
        <p className="hv-sample-note">Illustrative sample meal · Tap any step 1–4</p>
      </div>
    </div>
  );
}
