import React, { useEffect, useRef, useState } from 'react';
import { Printer, ShieldCheck, Lock, FileText, CheckCircle2, Clock } from 'lucide-react';
import { HeroTablesVisual } from '../components/home/HeroTablesVisual';
import { MenuPhotoVisual } from '../components/home/MenuPhotoVisual';
import { KhataVisual } from '../components/home/KhataVisual';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import './StandaloneBriefDemo.css';

/* Visual 2: Kitchen Board (green -> orange -> red + sliding new order) */
function DemoKitchenBoard() {
  const reducedMotion = usePrefersReducedMotion();
  const [hasNew, setHasNew] = useState(true);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setHasNew((prev) => !prev);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  const cards = [
    ...(hasNew
      ? [{ id: 'T4', dishes: '2 × Paneer Tikka, 4 × Butter Naan', wait: '2 min', tone: 'green', isNew: true }]
      : []),
    { id: 'T2', dishes: '1 × Dal Makhani, 2 × Roti', wait: '11 min', tone: 'orange', isNew: false },
    { id: 'T8', dishes: '2 × Chole Bhature', wait: '18 min', tone: 'red', isNew: false },
    { id: 'T5', dishes: '1 × Veg Biryani, 1 × Raita', wait: '6 min', tone: 'green', isNew: false },
  ];

  return (
    <figure className="bd-fig" aria-label="Kitchen board showing order cards coloured by waiting time from green to orange to red">
      <div className="bd-app-card">
        <div className="bd-app-card__head">
          <strong>Kitchen Screen</strong>
          <span>Live KOT queue</span>
        </div>
        <div className="bd-kitchen-grid">
          {cards.map((c) => (
            <div
              key={c.id}
              className={`bd-kcard bd-kcard--${c.tone} ${c.isNew ? 'bd-kcard--slide' : ''}`}
            >
              <div className="bd-kcard__top">
                <strong>{c.id}</strong>
                <span className={`bd-wait bd-wait--${c.tone}`}>
                  <Clock size={12} aria-hidden="true" />
                  {c.wait}
                </span>
              </div>
              <p>{c.dishes}</p>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="bd-caption">Illustration with sample data</figcaption>
    </figure>
  );
}

/* Visual 3: Day Summary (exact brief numbers + Night check box) */
const BRIEF_PAYMENTS = [
  { label: 'Cash', amount: '₹8,450', pct: 60, tone: 'teal' },
  { label: 'UPI', amount: '₹14,200', pct: 100, tone: 'green' },
  { label: 'Card', amount: '₹5,300', pct: 37, tone: 'blue' },
  { label: 'Khata', amount: '₹2,050', pct: 15, tone: 'orange' },
];

function DemoDaySummary() {
  const wrapRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [grown, setGrown] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setGrown(true);
      return undefined;
    }
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setGrown(true);
      return undefined;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setGrown(true);
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [reducedMotion]);

  return (
    <figure
      ref={wrapRef}
      className="bd-fig"
      aria-label="Day summary showing Cash ₹8,450, UPI ₹14,200, Card ₹5,300, Khata ₹2,050, Total ₹30,000 against ₹27,500 last week, and Night check"
    >
      <div className="bd-app-card">
        <div className="bd-app-card__head">
          <div>
            <strong>Today&apos;s Total</strong>
            <div className="bd-total tabular-nums">₹30,000</div>
          </div>
          <span className="bd-last-week tabular-nums">Same day last week: ₹27,500</span>
        </div>

        <div className="bd-bars">
          {BRIEF_PAYMENTS.map((p) => (
            <div key={p.label} className="bd-bar-row">
              <div className="bd-bar-meta">
                <span>{p.label}</span>
                <strong className="tabular-nums">{p.amount}</strong>
              </div>
              <div className="bd-bar-track">
                <div
                  className={`bd-bar-fill bd-bar-fill--${p.tone}`}
                  style={{ width: grown ? `${p.pct}%` : '0%' }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="bd-night-check">
          <strong>Night check</strong>
          <div className="bd-night-grid">
            <div>
              <span>Expected cash</span>
              <strong className="tabular-nums">₹8,450</strong>
            </div>
            <div>
              <span>Counted cash</span>
              <strong className="tabular-nums">₹8,300</strong>
            </div>
            <div>
              <span>Difference</span>
              <strong className="bd-diff tabular-nums">−₹150</strong>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="bd-caption">Illustration with sample data</figcaption>
    </figure>
  );
}

const OLD_VS_NEW = [
  { old: 'Paper slips', next: 'Kitchen screen or printed KOT' },
  { old: 'Handwritten khata', next: 'Digital ledger with reminders' },
  { old: 'Guessing stock', next: 'Stock reduces by recipe with each sale' },
  { old: 'Visiting each branch for numbers', next: 'One login for all branches' },
];

export function StandaloneBriefDemo() {
  useEffect(() => {
    document.title = 'Demo · Website Brief Sections & Visuals | RestroRaj';
  }, []);

  return (
    <div className="bd-page">
      <header className="bd-header">
        <div className="container bd-header__inner">
          <div className="bd-brand">
            <strong>RestroRaj</strong>
            <span className="bd-badge">Brief Demo · Visuals 1–5 &amp; Sections A–H</span>
          </div>
          <nav className="bd-nav" aria-label="Brief demo sections">
            <a href="#v1">Visual 1 (Tables)</a>
            <a href="#sec-a">A. Kitchen</a>
            <a href="#sec-b">B. Menu Photo</a>
            <a href="#sec-c">C. Day Summary</a>
            <a href="#sec-d">D. Khata</a>
            <a href="#sec-e">E–H. Sections</a>
          </nav>
        </div>
      </header>

      <main>
        {/* Visual 1: Hero Tables Screen */}
        <section id="v1" className="bd-section bd-section--deep">
          <div className="container">
            <div className="bd-head">
              <span className="bd-eyebrow">Visual 1 · Hero Tables Screen</span>
              <h1>Run your restaurant like a king.</h1>
              <p>
                Orders, kitchen, GST bills, stock, staff and khata in one app. It keeps billing
                even when the internet stops.
              </p>
            </div>
            <HeroTablesVisual />
            <p className="bd-caption bd-caption--dark">Illustration with sample data</p>
          </div>
        </section>

        {/* Section A: Your kitchen sees it live (Visual 2) */}
        <section id="sec-a" className="bd-section">
          <div className="container bd-split">
            <div className="bd-copy">
              <span className="bd-eyebrow">Section A · Visual 2</span>
              <h2>Your kitchen sees it live</h2>
              <p>Orders show on the kitchen screen, coloured by waiting time.</p>
            </div>
            <DemoKitchenBoard />
          </div>
        </section>

        {/* Section B: Your printed menu, ready in the app (Visual 5) */}
        <section id="sec-b" className="bd-section bd-section--alt">
          <div className="container bd-split bd-split--reverse">
            <div className="bd-copy">
              <span className="bd-eyebrow">Section B · Visual 5</span>
              <h2>Your printed menu, ready in the app</h2>
              <p>Take a photo of your menu in Gujarati, Hindi or English. Check the items, then save.</p>
            </div>
            <div>
              <MenuPhotoVisual />
              <p className="bd-caption">Illustration with sample data</p>
            </div>
          </div>
        </section>

        {/* Section C: Know where your money goes (Visual 3) */}
        <section id="sec-c" className="bd-section">
          <div className="container bd-split">
            <div className="bd-copy">
              <span className="bd-eyebrow">Section C · Visual 3</span>
              <h2>Know where your money goes</h2>
              <p>
                See today&apos;s sales by cash, UPI, card and khata. At closing, count cash and
                stock and see what is short.
              </p>
            </div>
            <DemoDaySummary />
          </div>
        </section>

        {/* Section D: Never forget who owes you (Visual 4) */}
        <section id="sec-d" className="bd-section bd-section--alt">
          <div className="container bd-split bd-split--reverse">
            <div className="bd-copy">
              <span className="bd-eyebrow">Section D · Visual 4</span>
              <h2>Never forget who owes you</h2>
              <p>See every customer balance, how many days it is pending, and send a reminder.</p>
            </div>
            <div>
              <KhataVisual />
              <p className="bd-caption">Illustration with sample data</p>
            </div>
          </div>
        </section>

        {/* Section E & F: Old way vs RestroRaj + Fact Strip */}
        <section id="sec-e" className="bd-section">
          <div className="container">
            <div className="bd-head">
              <span className="bd-eyebrow">Section E &amp; F</span>
              <h2>The old way vs. RestroRaj</h2>
            </div>

            <div className="bd-compare">
              <div className="bd-compare__col bd-compare__col--old">
                <h3>The old way</h3>
                <ul>
                  {OLD_VS_NEW.map((r) => (
                    <li key={r.old}>{r.old}</li>
                  ))}
                </ul>
              </div>
              <div className="bd-compare__col bd-compare__col--new">
                <h3>RestroRaj</h3>
                <ul>
                  {OLD_VS_NEW.map((r) => (
                    <li key={r.next}>
                      <CheckCircle2 size={15} aria-hidden="true" />
                      <span>{r.next}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bd-fact-strip">
              <div>
                <strong>19 reports</strong>
                <span>Sales, GST &amp; cash in PDF or Excel</span>
              </div>
              <div>
                <strong>3 menu photo languages</strong>
                <span>Gujarati, Hindi &amp; English</span>
              </div>
              <div>
                <strong>One login for all branches</strong>
                <span>View each shop or all together</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section G & H: Printers + Control */}
        <section className="bd-section bd-section--alt">
          <div className="container bd-two-col">
            <div className="bd-info-card">
              <span className="bd-info-icon" aria-hidden="true">
                <Printer size={18} />
              </span>
              <span className="bd-eyebrow">Section G</span>
              <h3>Works with your printer</h3>
              <p>
                80 mm and 56/58 mm thermal printers (Bluetooth on Android, any installed printer on
                Windows) and A4.
              </p>
            </div>

            <div className="bd-info-card">
              <span className="bd-info-icon" aria-hidden="true">
                <ShieldCheck size={18} />
              </span>
              <span className="bd-eyebrow">Section H</span>
              <h3>You stay in control</h3>
              <ul className="bd-control-list">
                <li>
                  <FileText size={14} aria-hidden="true" /> Permissions for each job
                </li>
                <li>
                  <FileText size={14} aria-hidden="true" /> Activity log
                </li>
                <li>
                  <Lock size={14} aria-hidden="true" /> Two-step login
                </li>
                <li>
                  <Lock size={14} aria-hidden="true" /> Data stored on the device is encrypted
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
