import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Check,
  Sun,
  Flame,
  Receipt,
  Moon,
  WifiOff,
  Wifi,
} from 'lucide-react';
import { Button } from '../components/Button';
import { CTASection } from '../components/CTASection';
import './Features.css';

gsap.registerPlugin(ScrollTrigger);

const FEATURE_SHIFTS = [
  {
    id: 'morning-setup',
    clock: '7:00 AM',
    shift: '01 · Morning Setup',
    icon: Sun,
    heading: 'Before the doors open.',
    cards: [
      {
        id: 'menu-management',
        title: 'Menu photo import',
        summary: 'Snap your printed menu once and review every dish before saving.',
        bullets: [
          'Reads Gujarati, Hindi & English photos',
          'Veg, Non-Veg, Egg & Jain tags',
          'Bulk price updates with Undo',
          'Sizes, add-ons & item notes',
        ],
        diagram: (
          <svg viewBox="0 0 260 96" className="pm-diag-svg" aria-hidden="true">
            <rect x="22" y="18" width="76" height="60" rx="6" fill="#F1F4F4" stroke="#0F5C5C" strokeWidth="1.5" />
            <rect x="32" y="28" width="24" height="4" rx="2" fill="#0F5C5C" />
            <rect x="32" y="38" width="44" height="4" rx="2" fill="#CBD5D5" />
            <rect x="32" y="48" width="38" height="4" rx="2" fill="#CBD5D5" />
            <rect x="32" y="60" width="32" height="11" rx="3" fill="#12752A" />
            <text x="48" y="68" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FBFCFC">PHOTO</text>
            <path d="M104 48 H144" stroke="#0F5C5C" strokeWidth="1.5" strokeDasharray="4 4" className="pm-flow" />
            <rect x="148" y="18" width="88" height="60" rx="8" fill="#0F5C5C" stroke="#0B4A4A" strokeWidth="1.5" />
            <text x="192" y="44" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FBFCFC">Menu Ready</text>
            <text x="192" y="61" textAnchor="middle" fontSize="9.5" fill="#9ADBD5">Veg · Egg · Jain</text>
            <circle cx="230" cy="22" r="8" fill="#12752A" className="pm-check-pulse" />
            <path d="M226.5 22 L229 24.5 L234 19.5" fill="none" stroke="#FBFCFC" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        id: 'stock-purchases',
        title: 'Stock, recipes & purchases',
        summary: 'Ingredients go down automatically by recipe while supplier bills stay tracked.',
        bullets: [
          'Recipe-based stock reduction',
          'Low-stock ingredient alerts',
          'Supplier bills, dues & returns',
          'AI recipe ideas (paid add-on)',
        ],
        diagram: (
          <svg viewBox="0 0 260 96" className="pm-diag-svg" aria-hidden="true">
            <rect x="24" y="20" width="58" height="14" rx="4" fill="#F1F4F4" stroke="#B5743C" strokeWidth="1.4" />
            <rect x="24" y="41" width="58" height="14" rx="4" fill="#F1F4F4" stroke="#B5743C" strokeWidth="1.4" />
            <rect x="24" y="62" width="58" height="14" rx="4" fill="#F1F4F4" stroke="#B5743C" strokeWidth="1.4" />
            <path d="M84 27 C112 27, 112 69, 146 69" fill="none" stroke="#B5743C" strokeWidth="1.4" strokeDasharray="4 3" className="pm-flow" />
            <path d="M84 69 C112 69, 112 27, 146 27" fill="none" stroke="#B5743C" strokeWidth="1.4" strokeDasharray="4 3" className="pm-flow" />
            <path d="M84 48 H146" fill="none" stroke="#B5743C" strokeWidth="1.4" strokeDasharray="4 3" className="pm-flow" />
            <rect x="148" y="20" width="88" height="14" rx="4" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1.2" />
            <rect x="148" y="41" width="88" height="14" rx="4" fill="#F1F4F4" stroke="#A84300" strokeWidth="1.2" />
            <rect x="148" y="62" width="88" height="14" rx="4" fill="#12752A" />
            <text x="192" y="30" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F5C5C">Paneer 1.8 kg</text>
            <text x="192" y="51" textAnchor="middle" fontSize="9" fontWeight="700" fill="#A84300">Butter Alert</text>
            <text x="192" y="72" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FBFCFC">Bills Synced ✓</text>
          </svg>
        ),
      },
      {
        id: 'staff-management',
        title: 'Staff, shifts & salary',
        summary: 'Manage attendance, shift allocation, advances, and payslips without a separate tool.',
        bullets: [
          'Daily attendance & overtime',
          'Shifts, swaps & time off',
          'Salary, advances & payslips',
          'Tasks & owner/staff meal logs',
        ],
        diagram: (
          <svg viewBox="0 0 260 96" className="pm-diag-svg" aria-hidden="true">
            {[42, 92, 142].map((cx) => (
              <g key={cx}>
                <circle cx={cx} cy="34" r="9" fill="#0F5C5C" />
                <path d={`M${cx - 12} 54 C${cx - 12} 44 ${cx + 12} 44 ${cx + 12} 54 Z`} fill="#5FB3AD" />
                <rect x={cx - 6} y="62" width="12" height="12" rx="3" fill="#F1F4F4" stroke="#B5743C" strokeWidth="1.4" />
                <path d={`M${cx - 3} 68 L${cx - 1} 70 L${cx + 4} 65`} fill="none" stroke="#12752A" strokeWidth="1.5" />
              </g>
            ))}
            <rect x="176" y="20" width="54" height="58" rx="6" fill="#F1F4F4" stroke="#CBD5D5" strokeWidth="1.4" />
            <text x="203" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F5C5C">₹</text>
            <rect x="186" y="50" width="34" height="4" rx="2" fill="#CBD5D5" />
            <rect x="186" y="58" width="26" height="4" rx="2" fill="#CBD5D5" />
            <rect x="186" y="66" width="30" height="4" rx="2" fill="#12752A" />
          </svg>
        ),
      },
    ],
  },
  {
    id: 'rush-hour',
    clock: '1:00 PM',
    shift: '02 · Busy Hours',
    icon: Flame,
    heading: 'When every table fills up.',
    cards: [
      {
        id: 'tables-orders',
        title: 'Tables & quick orders',
        summary: 'See every table status clearly and punch dine-in, takeaway, or delivery orders fast.',
        bullets: [
          'Live free, eating & bill statuses',
          'Merge & split tables with Undo',
          'Reservations & QSR token numbers',
          'Fixed or per-km delivery charge',
        ],
        diagram: (
          <svg viewBox="0 0 260 96" className="pm-diag-svg" aria-hidden="true">
            <rect x="26" y="22" width="58" height="52" rx="8" fill="#0F5C5C" stroke="#5FB3AD" strokeWidth="1.4" />
            <text x="55" y="46" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FBFCFC">T1</text>
            <text x="55" y="62" textAnchor="middle" fontSize="9.5" fill="#9ADBD5">Free</text>
            <rect x="101" y="22" width="58" height="52" rx="8" fill="#0F5C5C" stroke="#12752A" strokeWidth="1.6" />
            <text x="130" y="46" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FBFCFC">T4</text>
            <text x="130" y="62" textAnchor="middle" fontSize="9.5" fill="#9ADBD5">₹840</text>
            <rect x="176" y="22" width="58" height="52" rx="8" fill="#0F5C5C" stroke="#B5743C" strokeWidth="1.5" />
            <text x="205" y="46" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FBFCFC">T5</text>
            <text x="205" y="62" textAnchor="middle" fontSize="9.5" fill="#B5743C">Bill</text>
          </svg>
        ),
      },
      {
        id: 'qr-ordering',
        title: 'Guest QR ordering',
        summary: 'Guests scan a table QR in their browser while staff approve before kitchen.',
        bullets: [
          'Opens in phone browser (no app)',
          'Order, call staff, or ask for bill',
          'Alerts move to next helper if busy',
          'Staff confirm before kitchen sees it',
        ],
        diagram: (
          <svg viewBox="0 0 260 96" className="pm-diag-svg" aria-hidden="true">
            <rect x="28" y="18" width="58" height="60" rx="6" fill="#F1F4F4" stroke="#0F5C5C" strokeWidth="1.6" />
            <rect x="38" y="28" width="14" height="14" fill="none" stroke="#101A1A" strokeWidth="2" />
            <rect x="58" y="28" width="14" height="14" fill="none" stroke="#101A1A" strokeWidth="2" />
            <rect x="38" y="48" width="14" height="14" fill="none" stroke="#101A1A" strokeWidth="2" />
            <path d="M94 48 H138" stroke="#0F5C5C" strokeWidth="1.5" strokeDasharray="4 4" className="pm-flow" />
            <rect x="144" y="22" width="88" height="52" rx="8" fill="#0F5C5C" stroke="#12752A" strokeWidth="1.6" className="pm-check-pulse" />
            <text x="188" y="46" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FBFCFC">Staff OK ✓</text>
            <text x="188" y="62" textAnchor="middle" fontSize="9.5" fill="#9ADBD5">To Kitchen</text>
          </svg>
        ),
      },
      {
        id: 'kitchen-management',
        title: 'Kitchen screen & KOT slips',
        summary: 'Show waiting times clearly on screen or print slips straight to the stove.',
        bullets: [
          'Yellow/red wait-time colour cues',
          'One list of dishes left to cook',
          'Thermal KOT slip printing',
          'Instant ready alert to waiters',
        ],
        diagram: (
          <svg viewBox="0 0 260 96" className="pm-diag-svg" aria-hidden="true">
            <rect x="24" y="22" width="64" height="52" rx="6" fill="#F1F4F4" stroke="#12752A" strokeWidth="1.5" />
            <text x="56" y="45" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#101A1A">T2 · 4m</text>
            <text x="56" y="61" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#12752A">Fresh</text>
            <rect x="98" y="22" width="64" height="52" rx="6" fill="#F1F4F4" stroke="#B5743C" strokeWidth="1.5" />
            <text x="130" y="45" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#101A1A">T4 · 11m</text>
            <text x="130" y="61" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#A84300">Cooking</text>
            <rect x="172" y="22" width="64" height="52" rx="6" fill="#F1F4F4" stroke="#A51B1B" strokeWidth="1.5" />
            <text x="204" y="45" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#101A1A">T7 · 18m</text>
            <text x="204" y="61" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#A51B1B">Late!</text>
          </svg>
        ),
      },
    ],
  },
  {
    id: 'billing-regulars',
    clock: '7:00 PM',
    shift: '03 · Bills & Regulars',
    icon: Receipt,
    heading: 'At the counter & with regulars.',
    cards: [
      {
        id: 'gst-billing',
        title: 'GST billing & payments',
        summary: 'Generate GST bills with CGST & SGST and keep billing even without internet.',
        bullets: [
          'Cash, UPI & card recording',
          'Split bills & part payments',
          '80mm / 58mm thermal & A4 print',
          'WhatsApp PDF (linked Windows PC)',
        ],
        diagram: (
          <svg viewBox="0 0 260 96" className="pm-diag-svg" aria-hidden="true">
            <rect x="34" y="16" width="68" height="64" rx="5" fill="#F1F4F4" stroke="#0F5C5C" strokeWidth="1.5" />
            <rect x="44" y="26" width="38" height="4" rx="2" fill="#0F5C5C" />
            <rect x="44" y="36" width="46" height="4" rx="2" fill="#CBD5D5" />
            <rect x="44" y="56" width="34" height="12" rx="3" fill="#12752A" />
            <text x="61" y="65" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FBFCFC">GST</text>
            <path d="M108 48 H148" stroke="#0F5C5C" strokeWidth="1.5" strokeDasharray="4 4" className="pm-flow" />
            <rect x="154" y="24" width="76" height="48" rx="8" fill="#0F5C5C" stroke="#12752A" strokeWidth="1.5" className="pm-check-pulse" />
            <text x="192" y="48" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FBFCFC">₹840</text>
            <text x="192" y="64" textAnchor="middle" fontSize="9" fill="#9ADBD5">Offline OK ✓</text>
          </svg>
        ),
      },
      {
        id: 'khata-loyalty',
        title: 'Khata, customers & loyalty',
        summary: 'Track customer credit, pending days, and repeat-visit offers in one place.',
        bullets: [
          'Customer credit ledger & ageing',
          'Payment reminders for dues',
          'Birthdays & anniversary offers',
          'Loyalty points, coupons & happy hours',
        ],
        diagram: (
          <svg viewBox="0 0 260 96" className="pm-diag-svg" aria-hidden="true">
            <rect x="28" y="20" width="90" height="56" rx="6" fill="#F1F4F4" stroke="#B5743C" strokeWidth="1.5" />
            <text x="73" y="44" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#101A1A">Khata Ledger</text>
            <text x="73" y="61" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#A84300">Due: ₹600</text>
            <path d="M124 48 H152" stroke="#0F5C5C" strokeWidth="1.5" strokeDasharray="4 4" className="pm-flow" />
            <rect x="156" y="20" width="76" height="56" rx="6" fill="#0F5C5C" stroke="#12752A" strokeWidth="1.5" className="pm-check-pulse" />
            <text x="194" y="44" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FBFCFC">Points +50</text>
            <text x="194" y="61" textAnchor="middle" fontSize="9" fill="#9ADBD5">Reminder ✓</text>
          </svg>
        ),
      },
      {
        id: 'bulk-tiffin',
        title: 'Bulk orders & tiffin service',
        summary: 'Handle party quotations alongside daily tiffin subscriptions cleanly.',
        bullets: [
          'Event & party quotations',
          'Advance payments & kitchen lists',
          'Tiffin customers & meal plans',
          'Separate Lunch & Dinner lists',
        ],
        diagram: (
          <svg viewBox="0 0 260 96" className="pm-diag-svg" aria-hidden="true">
            <rect x="28" y="22" width="94" height="22" rx="5" fill="#0F5C5C" stroke="#0B4A4A" strokeWidth="1.4" />
            <text x="75" y="36" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FBFCFC">Lunch · 24</text>
            <rect x="28" y="52" width="94" height="22" rx="5" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1.4" />
            <text x="75" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F5C5C">Dinner · 18</text>
            <rect x="142" y="22" width="90" height="52" rx="6" fill="#F1F4F4" stroke="#12752A" strokeWidth="1.5" />
            <text x="187" y="45" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#101A1A">Party Quote</text>
            <text x="187" y="61" textAnchor="middle" fontSize="9" fontWeight="700" fill="#12752A">Advance Paid ✓</text>
          </svg>
        ),
      },
    ],
  },
  {
    id: 'closing-time',
    clock: '11:00 PM',
    shift: '04 · Closing Time',
    icon: Moon,
    heading: 'Before locking up for the night.',
    cards: [
      {
        id: 'reports-control',
        title: 'Reports & business control',
        summary: 'Review day-close cash, stock counts, and all 19 reports from one place.',
        bullets: [
          '19 reports in PDF & Excel',
          'Day-close cash & stock counting',
          'Role-based access & activity logs',
          'Two-step login protection',
        ],
        diagram: (
          <svg viewBox="0 0 260 96" className="pm-diag-svg" aria-hidden="true">
            <rect x="34" y="48" width="16" height="28" rx="3" fill="#D5E6E5" />
            <rect x="58" y="36" width="16" height="40" rx="3" fill="#0F5C5C" />
            <rect x="82" y="24" width="16" height="52" rx="3" fill="#B5743C" />
            <path d="M108 50 H142" stroke="#0F5C5C" strokeWidth="1.5" strokeDasharray="4 4" className="pm-flow" />
            <rect x="146" y="22" width="84" height="52" rx="6" fill="#0F5C5C" stroke="#12752A" strokeWidth="1.5" className="pm-check-pulse" />
            <text x="188" y="46" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FBFCFC">19 Reports</text>
            <text x="188" y="62" textAnchor="middle" fontSize="9.5" fill="#9ADBD5">PDF &amp; Excel ✓</text>
          </svg>
        ),
      },
      {
        id: 'multi-branch',
        title: 'Multi-branch management',
        summary: 'View all your outlets from one login while keeping each branch separate.',
        bullets: [
          'One login for all outlets',
          'Switch branches or view together',
          'Separate staff, stock & bills',
          'Job-based staff permissions',
        ],
        diagram: (
          <svg viewBox="0 0 260 96" className="pm-diag-svg" aria-hidden="true">
            <rect x="28" y="20" width="60" height="24" rx="5" fill="#F1F4F4" stroke="#0F5C5C" strokeWidth="1.4" />
            <text x="58" y="36" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F5C5C">Main</text>
            <rect x="28" y="52" width="60" height="24" rx="5" fill="#F1F4F4" stroke="#0F5C5C" strokeWidth="1.4" />
            <text x="58" y="68" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F5C5C">City</text>
            <path d="M88 32 L144 48 M88 64 L144 48" stroke="#0F5C5C" strokeWidth="1.4" strokeDasharray="3 3" className="pm-flow" />
            <rect x="146" y="24" width="86" height="48" rx="8" fill="#0F5C5C" stroke="#12752A" strokeWidth="1.5" className="pm-check-pulse" />
            <text x="189" y="47" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FBFCFC">1 Owner Login</text>
            <text x="189" y="62" textAnchor="middle" fontSize="9" fill="#9ADBD5">All Outlets ✓</text>
          </svg>
        ),
      },
    ],
  },
];

export function Features() {
  const { hash } = useLocation();
  const pageRef = useRef(null);
  const shiftsRef = useRef(null);
  const timeFillRef = useRef(null);
  const stopsRef = useRef(null);
  const [activeShift, setActiveShift] = useState(0);

  useEffect(() => {
    document.title = 'Features | RestroRaj: How RestroRaj helps all day';
    const metaDesc = document.querySelector('meta[name="description"]');
    const previousDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Simple guide to RestroRaj features from morning setup to night closing: photo menu import, tables, QR ordering, kitchen slips, GST bills, khata, stock, staff, tiffin, 19 reports, and multi-branch.'
      );
    }
    return () => {
      if (metaDesc && previousDesc) {
        metaDesc.setAttribute('content', previousDesc);
      }
    };
  }, []);

  useEffect(() => {
    const key = hash.replace('#', '');
    if (!key) return;
    const timer = window.setTimeout(() => {
      document.getElementById(key)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [hash]);

  useEffect(() => {
    const root = pageRef.current;
    const shiftsWrap = shiftsRef.current;
    const timeFill = timeFillRef.current;
    if (!root || !shiftsWrap || !timeFill) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          timeFill,
          { width: '8%' },
          {
            width: '100%',
            ease: 'none',
            scrollTrigger: {
              trigger: shiftsWrap,
              start: 'top 32%',
              end: 'bottom 80%',
              scrub: 0.25,
            },
          }
        );

        FEATURE_SHIFTS.forEach((sh, idx) => {
          const el = document.getElementById(sh.id);
          if (!el) return;
          ScrollTrigger.create({
            trigger: el,
            start: 'top 46%',
            end: 'bottom 46%',
            onEnter: () => setActiveShift(idx),
            onEnterBack: () => setActiveShift(idx),
          });
        });

        gsap.utils.toArray('.pm-grid', root).forEach((grid) => {
          const cards = grid.querySelectorAll('.pm-card');
          gsap.from(cards, {
            y: 22,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: grid,
              start: 'top 86%',
              once: true,
            },
          });
        });
      }, root);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const container = stopsRef.current;
    if (!container) return;
    const activeEl = container.children[activeShift];
    if (!activeEl) return;
    const targetLeft =
      activeEl.offsetLeft - container.clientWidth / 2 + activeEl.offsetWidth / 2;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  }, [activeShift]);

  return (
    <div ref={pageRef} className="features-page">
      {/* Compact Hero */}
      <section className="section features-hero">
        <div className="container features-hero__inner">
          <span className="eyebrow">All 11 Features by Shift</span>
          <h1>Built for every shift, from Morning to Closing.</h1>
          <p className="features-hero__desc">
            From opening in the morning to counting cash at night. Everything your staff needs, grouped by the four parts of your restaurant day.
          </p>
          <div className="features-hero__actions">
            <Button to="/demo" variant="primary" size="md">
              Book a free demo
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
            <Button href="#offline-vs-online" variant="secondary" size="md">
              Offline vs internet
            </Button>
          </div>
        </div>
      </section>

      {/* Borderless Sticky Day-Time Bar */}
      <div className="pm-timebar" aria-label="Scroll-linked day timeline">
        <div className="container pm-timebar__inner">
          <div ref={stopsRef} className="pm-timebar__stops">
            {FEATURE_SHIFTS.map((sh, idx) => {
              const Icon = sh.icon;
              return (
                <a
                  key={sh.id}
                  href={`#${sh.id}`}
                  className={`pm-timebar__stop ${idx === activeShift ? 'is-active' : idx < activeShift ? 'is-past' : ''}`}
                >
                  <Icon size={13} aria-hidden="true" />
                  <strong>{sh.clock}</strong>
                  <span>{sh.shift.split('·')[1].trim()}</span>
                </a>
              );
            })}
          </div>
          <div className="pm-timebar__track" aria-hidden="true">
            <div ref={timeFillRef} className="pm-timebar__fill">
              <span className="pm-timebar__dot" />
            </div>
          </div>
        </div>
      </div>

      {/* 4 Shift Sections */}
      <div ref={shiftsRef} className="pm-page">
        {FEATURE_SHIFTS.map((group) => {
          const Icon = group.icon;
          return (
            <section key={group.id} id={group.id} className="section pm-shift">
              <div className="container">
                <div className="pm-shift__head">
                  <div className="pm-shift__title">
                    <span className="pm-shift__time">
                      <Icon size={14} aria-hidden="true" />
                      {group.clock} &middot; {group.shift}
                    </span>
                    <h2>{group.heading}</h2>
                  </div>
                </div>

                <div className="pm-grid">
                  {group.cards.map((card) => (
                    <article key={card.id} id={card.id} className="pm-card">
                      <div className="pm-card__diag">{card.diagram}</div>
                      <div className="pm-card__body">
                        <h3>{card.title}</h3>
                        <p className="pm-card__summary">{card.summary}</p>
                        <hr className="pm-card__rule" />
                        <ul className="pm-card__list">
                          {card.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Compact Offline vs Online Reference */}
      <section className="section ft-offline-band" id="offline-vs-online">
        <div className="container">
          <div className="ft-offline-head">
            <span className="eyebrow">Internet Guide</span>
            <h2>What works offline vs. what needs internet.</h2>
          </div>

          <div className="ft-conn-table-wrap">
            <table className="ft-conn-table">
              <thead>
                <tr>
                  <th scope="col" className="ft-conn-th--off">
                    <span className="ft-conn-item">
                      <WifiOff size={15} aria-hidden="true" />
                      <span>Works without internet (daily work)</span>
                    </span>
                  </th>
                  <th scope="col" className="ft-conn-th--on">
                    <span className="ft-conn-item">
                      <Wifi size={15} aria-hidden="true" />
                      <span>Needs internet</span>
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><span className="ft-conn-item"><Check size={14} aria-hidden="true" /><span>Taking orders</span></span></td>
                  <td><span className="ft-conn-item"><Check size={14} aria-hidden="true" /><span>Guest QR ordering</span></span></td>
                </tr>
                <tr>
                  <td><span className="ft-conn-item"><Check size={14} aria-hidden="true" /><span>Making &amp; printing bills</span></span></td>
                  <td><span className="ft-conn-item"><Check size={14} aria-hidden="true" /><span>Joining tables &amp; table bookings</span></span></td>
                </tr>
                <tr>
                  <td><span className="ft-conn-item"><Check size={14} aria-hidden="true" /><span>Taking payments</span></span></td>
                  <td><span className="ft-conn-item"><Check size={14} aria-hidden="true" /><span>Part payments</span></span></td>
                </tr>
                <tr>
                  <td><span className="ft-conn-item"><Check size={14} aria-hidden="true" /><span>Customer Khata entries</span></span></td>
                  <td><span className="ft-conn-item"><Check size={14} aria-hidden="true" /><span>Staff shifts &amp; night close</span></span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Free Demo"
        title="See RestroRaj with your own menu."
        description="Send us a photo of your menu and we will show you how it works."
      />
    </div>
  );
}
