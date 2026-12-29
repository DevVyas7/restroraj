import React, { useEffect } from 'react';
import {
  ArrowRight,
  Hash,
  QrCode,
  ShoppingBag,
  Clock,
  ChefHat,
  Printer,
  Bell,
  Check,
  Info,
} from 'lucide-react';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { CTASection } from '../components/CTASection';
import { QSRTokenPreview } from '../components/qsr/QSRTokenPreview';
import { QRPhoneShowcase } from '../components/showcases/QRPhoneShowcase';
import './QSR.css';

const counterSteps = [
  {
    num: '01',
    title: 'Take the counter or QR order',
    desc: 'Enter orders rapidly at the counter (with initials search like "pbm"), or confirm incoming guest orders from the counter QR.',
  },
  {
    num: '02',
    title: 'Identify by token or table number',
    desc: 'Assign counter orders a token number, or tag takeaway orders with the guest’s table number so pickup stays unmistakable.',
  },
  {
    num: '03',
    title: 'Coordinate prep and handoff',
    desc: 'Forward confirmed orders to the kitchen screen or thermal KOT printer, and notify the helper once food is ready.',
  },
];

const kitchenFeatures = [
  {
    icon: Clock,
    title: 'Kitchen screen with waiting times',
    desc: 'Tickets are coloured by how long they have waited so busy counters catch slow items early.',
  },
  {
    icon: ChefHat,
    title: 'One list still to cook',
    desc: 'Combine pending quantities into a single list of items still left to prepare across active orders.',
  },
  {
    icon: Printer,
    title: 'KOT printing',
    desc: 'Print crisp KOTs to thermal printers (80 mm and 56/58 mm: Bluetooth on Android, installed printers on Windows).',
  },
  {
    icon: Bell,
    title: 'Ready notifications for helpers',
    desc: 'Alert the helper when an order is ready for pickup at the pass.',
  },
];

const cookListSample = [
  { item: 'Masala Dosa', qty: '4', note: 'Across 3 tokens' },
  { item: 'Veg Burger Combo', qty: '2', note: 'Across 2 tokens' },
  { item: 'Paneer Roll', qty: '3', note: 'Includes Table T4 takeaway' },
  { item: 'Cold Drink / Coffee', qty: '5', note: 'Drinks station' },
];

export function QSR() {
  useEffect(() => {
    document.title = 'RestroRaj for QSR & Food Courts | Counter Tokens & QR Ordering';
    const metaDesc = document.querySelector('meta[name="description"]');
    const previousDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'QSR and food court billing software with counter orders, tokens, counter QR ordering, takeaway by table number, KOT printing, and kitchen waiting-time tracking.'
      );
    }
    return () => {
      if (metaDesc && previousDesc) {
        metaDesc.setAttribute('content', previousDesc);
      }
    };
  }, []);

  return (
    <div className="qsr-page">
      {/* A. Hero */}
      <section className="qsr-hero section--dark">
        <div className="container qsr-hero__grid">
          <div className="qsr-hero__content">
            <span className="eyebrow eyebrow--dark">For QSRs &amp; Food Court Counters</span>
            <h1>Keep the counter moving. Keep every order in reach.</h1>
            <p className="qsr-hero__desc">
              Manage high-volume counter orders with tokens, offer a counter QR menu with no app to
              install, handle takeaway by table number, and keep your kitchen coordinated during
              peak rush hours.
            </p>
            <div className="qsr-hero__actions">
              <Button to="/demo" variant="mint" size="lg">
                Book a Free Demo
                <ArrowRight size={17} aria-hidden="true" />
              </Button>
              <Button to="/features" variant="outline-dark" size="lg">
                Explore Features
              </Button>
            </div>
            <ul className="qsr-hero__chips" aria-label="Core QSR priorities">
              <li><Hash size={13} aria-hidden="true" />Counter orders with tokens</li>
              <li><QrCode size={13} aria-hidden="true" />Counter QR ordering</li>
              <li><ShoppingBag size={13} aria-hidden="true" />Takeaway by table number</li>
            </ul>
          </div>

          <div className="qsr-hero__visual">
            <QSRTokenPreview />
          </div>
        </div>
      </section>

      {/* B. Counter Ordering Workflow */}
      <section className="section section--surface" id="counter-workflow">
        <div className="container">
          <SectionHeading
            eyebrow="Counter Workflow"
            title="Clear order handling from counter tap to pickup."
            description="Keep the cashier and kitchen following one simple sequence even when a queue builds up."
            align="center"
          />

          <div className="qsr-steps-grid">
            {counterSteps.map((s) => (
              <article key={s.num} className="qsr-step-card">
                <span className="qsr-step-num tabular-nums">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* C. Token-Based Order Management */}
      <section className="section" id="tokens">
        <div className="container qsr-split">
          <div className="qsr-copy">
            <span className="eyebrow">QSR Token Management</span>
            <h2>Identify every counter order cleanly with tokens.</h2>
            <p className="qsr-lead">
              When dozens of quick orders move through a small counter, token numbers keep cashier,
              kitchen, and guests referring to the exact same order without confusion.
            </p>
            <ul className="qsr-checklist">
              <li>
                <span className="qsr-check" aria-hidden="true"><Check size={14} /></span>
                <span>Counter orders use tokens so quick-service queues stay easy to track.</span>
              </li>
              <li>
                <span className="qsr-check" aria-hidden="true"><Check size={14} /></span>
                <span>Confirmed orders pass directly to the kitchen screen or printed KOT.</span>
              </li>
              <li>
                <span className="qsr-check" aria-hidden="true"><Check size={14} /></span>
                <span>Works alongside everyday GST bills with CGST and SGST, cash, UPI, and card recording.</span>
              </li>
            </ul>
          </div>

          <div className="qsr-token-card" aria-label="Sample token stages">
            <div className="qsr-token-card__head">
              <h3>Sample token flow</h3>
              <span className="qsr-tag">Illustrative</span>
            </div>
            <div className="qsr-token-stages">
              <div className="qsr-stage-box">
                <span className="qsr-stage-tag qsr-stage-tag--wait">Waiting</span>
                <strong className="tabular-nums">#104</strong>
                <span>Confirmed &amp; sent to kitchen</span>
              </div>
              <div className="qsr-stage-box">
                <span className="qsr-stage-tag qsr-stage-tag--prep">Preparing</span>
                <strong className="tabular-nums">#102</strong>
                <span>Visible on kitchen screen</span>
              </div>
              <div className="qsr-stage-box">
                <span className="qsr-stage-tag qsr-stage-tag--ready">Ready</span>
                <strong className="tabular-nums">#101</strong>
                <span>Helper notified for pickup</span>
              </div>
            </div>
            <p className="qsr-token-note">
              Sample illustration only — use the interactive preview at the top of this page to step
              sample tokens forward.
            </p>
          </div>
        </div>
      </section>

      {/* D. Counter QR Ordering */}
      <section className="section section--alt" id="counter-qr">
        <div className="container qsr-split qsr-split--reverse">
          <div className="qsr-visual-center">
            <QRPhoneShowcase />
          </div>

          <div className="qsr-copy">
            <span className="eyebrow">Counter QR Ordering</span>
            <h2>Give queued guests a browser menu with zero app install.</h2>
            <p className="qsr-lead">
              Place a ready-made printable QR code right at the counter. Guests scan it on their
              own phone, browse your menu, place an order, call staff, or ask to pay—no app or
              login required.
            </p>
            <ul className="qsr-checklist">
              <li>
                <span className="qsr-check" aria-hidden="true"><Check size={14} /></span>
                <span>Opens straight in the phone’s browser with nothing to download.</span>
              </li>
              <li>
                <span className="qsr-check" aria-hidden="true"><Check size={14} /></span>
                <span>Each order alerts one helper first, moving to the next if nobody answers.</span>
              </li>
              <li>
                <span className="qsr-check" aria-hidden="true"><Check size={14} /></span>
                <span>Staff confirm every guest order before it reaches the kitchen.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* E. Takeaway by Table Number */}
      <section className="section section--surface" id="takeaway-table">
        <div className="container qsr-split">
          <div className="qsr-copy">
            <span className="eyebrow">Takeaway by Table Number</span>
            <h2>Keep takeaway bags matched to the right table number.</h2>
            <p className="qsr-lead">
              In food courts and shared seating counters, takeaway orders often need a clear table
              reference. RestroRaj supports tagging takeaway orders directly by table number so
              staff hand off the right parcel without guesswork.
            </p>
          </div>

          <div className="qsr-compare-card" aria-label="Sample counter token vs takeaway by table">
            <div className="qsr-compare-row">
              <div>
                <span className="qsr-compare-label">Counter Order</span>
                <strong className="tabular-nums">Token #102</strong>
              </div>
              <span className="qsr-tag">Pickup at counter</span>
            </div>
            <div className="qsr-compare-row qsr-compare-row--accent">
              <div>
                <span className="qsr-compare-label">Takeaway Order</span>
                <strong className="tabular-nums">Takeaway · Table T4</strong>
              </div>
              <span className="qsr-tag qsr-tag--teal">Matched to table #</span>
            </div>
            <p className="qsr-token-note">Sample ticket labels (illustrative preview).</p>
          </div>
        </div>
      </section>

      {/* F. Kitchen Coordination */}
      <section className="section" id="kitchen">
        <div className="container">
          <SectionHeading
            eyebrow="Kitchen Coordination"
            title="One combined cook list for fast-moving food courts."
            description="Keep the kitchen focused on what needs cooking next—without piling up loose paper slips."
          />

          <div className="qsr-kitchen-layout">
            <div className="qsr-kitchen-grid">
              {kitchenFeatures.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className="qsr-kitchen-card">
                    <span className="qsr-kitchen-icon" aria-hidden="true">
                      <Icon size={19} />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </article>
                );
              })}
            </div>

            <div className="qsr-cooklist-card" aria-label="Sample combined still-to-cook list">
              <div className="qsr-token-card__head">
                <h3>Still to cook (Sample)</h3>
                <span className="qsr-tag">Combined list</span>
              </div>
              <ul className="qsr-cooklist">
                {cookListSample.map((row) => (
                  <li key={row.item}>
                    <div>
                      <strong>{row.item}</strong>
                      <span>{row.note}</span>
                    </div>
                    <span className="qsr-qty tabular-nums">×{row.qty}</span>
                  </li>
                ))}
              </ul>
              <p className="qsr-token-note">Illustrative dummy quantities only.</p>
            </div>
          </div>

          <div className="qsr-offline-note">
            <Info size={16} aria-hidden="true" />
            <p>
              Daily orders, bills, printing, payments, and khata continue working offline. Guest QR
              orders, merging tables, reservations, part payments, staff shifts, and day close
              require an internet connection.
            </p>
          </div>
        </div>
      </section>

      {/* G. Closing CTA */}
      <CTASection
        eyebrow="Free Demo"
        title="Run a calmer counter rush."
        description="Send us a photo of your menu and see how RestroRaj fits your QSR or food court counter in a free demo."
        primaryLabel="Book a Free Demo"
        primaryTo="/demo"
        secondaryLabel="Explore All Features"
        secondaryTo="/features"
      />
    </div>
  );
}
