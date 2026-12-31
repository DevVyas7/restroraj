import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Building2,
  FileSpreadsheet,
  PackageCheck,
  QrCode,
  ReceiptText,
  Users,
} from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import './film.css';

const BILL_ROWS = [
  {
    id: 'billing',
    Icon: ReceiptText,
    label: 'Billing',
    detail: 'works without internet',
  },
  {
    id: 'qr',
    Icon: QrCode,
    label: 'QR ordering',
    detail: 'guests order with no app',
  },
  {
    id: 'stock',
    Icon: PackageCheck,
    label: 'Stock',
    detail: 'updates with every sale',
  },
  {
    id: 'khata',
    Icon: BookOpen,
    label: 'Khata',
    detail: 'know who owes you',
  },
  {
    id: 'staff',
    Icon: Users,
    label: 'Staff',
    detail: 'attendance and salary',
  },
  {
    id: 'branches',
    Icon: Building2,
    label: 'Branches',
    detail: 'one login for all',
  },
  {
    id: 'reports',
    Icon: FileSpreadsheet,
    label: 'Reports',
    detail: 'download as PDF or Excel',
  },
];

// 9 feed steps (~3.9s) + brief hold (~2.1s) before repeating
const FEED_OFFSETS = [-100, -86, -75, -64, -54, -43, -32, -22, -11, 0];
const TOTAL_STEPS = FEED_OFFSETS.length - 1;
const STEP_MS = 430;
const HOLD_MS = 2100;

function ZigzagEdge() {
  return (
    <svg
      className="lb-zigzag"
      viewBox="0 0 320 12"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polygon
        points="0,0 320,0 320,3 312,11 304,3 296,11 288,3 280,11 272,3 264,11 256,3 248,11 240,3 232,11 224,3 216,11 208,3 200,11 192,3 184,11 176,3 168,11 160,3 152,11 144,3 136,11 128,3 120,11 112,3 104,11 96,3 88,11 80,3 72,11 64,3 56,11 48,3 40,11 32,3 24,11 16,3 8,11 0,3"
        fill="#FBFCFC"
      />
    </svg>
  );
}

export function HeroFilmCanvas() {
  const wrapRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [inView, setInView] = useState(true);
  const [step, setStep] = useState(() => (reducedMotion ? TOTAL_STEPS : 0));

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setStep(TOTAL_STEPS);
      return undefined;
    }
    if (!inView) return undefined;

    const delay = step === 0 ? 180 : step >= TOTAL_STEPS ? HOLD_MS : STEP_MS;
    const timer = window.setTimeout(() => {
      setStep((prev) => (prev >= TOTAL_STEPS ? 0 : prev + 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [reducedMotion, inView, step]);

  const isPrinting = !reducedMotion && step < TOTAL_STEPS;
  const translateY = `${FEED_OFFSETS[step]}%`;

  return (
    <div
      ref={wrapRef}
      className="lb-wrap"
      aria-label="Thermal printer with a RestroRaj bill listing Billing, QR ordering, Stock, Khata, Staff, Branches, Reports, and TOTAL Apps you need: 1"
    >
      {/* Compact Deep Teal Thermal Printer (stays in front) */}
      <div className="lb-printer" aria-hidden="true">
        <div className="lb-printer-top">
          <span className="lb-printer-brand">RestroRaj Thermal</span>
          <span className={`lb-printer-led${isPrinting ? ' is-printing' : ''}`}>
            <i /> {isPrinting ? 'Printing...' : 'Ready'}
          </span>
        </div>
        <div className="lb-printer-slot" />
      </div>

      {/* Clipped Paper Feed Wrapper (reserves full height, hides paper above slot) */}
      <div className="lb-paper-clip">
        <div
          className={`lb-paper-stage${reducedMotion || step === 0 ? ' is-instant' : ''}`}
          style={{ transform: `translateY(${translateY})` }}
          data-feed-step={step}
        >
          <div className="lb-bill">
            <div className="lb-bill-head">
              <span>YOUR RESTAURANT</span>
              <span>ONE BILL</span>
            </div>

            <div className="lb-rows">
              {BILL_ROWS.map((row) => {
                const Icon = row.Icon;
                return (
                  <div key={row.id} className="lb-row">
                    <span className="lb-row-icon" aria-hidden="true">
                      <Icon size={16} strokeWidth={2} />
                    </span>
                    <span className="lb-row-text">
                      <strong>{row.label}:</strong> {row.detail}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="lb-total-row">
              <span className="lb-row-icon lb-row-icon--total" aria-hidden="true">
                <img src="/logo/restroraj-mark.png" alt="" className="lb-total-logo" />
              </span>
              <span className="lb-total-text">TOTAL · Apps you need: 1</span>
            </div>
          </div>
          <ZigzagEdge />
        </div>
      </div>
    </div>
  );
}
