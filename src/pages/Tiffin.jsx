import React, { useEffect } from 'react';
import {
  ArrowRight,
  Users,
  ClipboardList,
  Sun,
  Moon,
  Truck,
  BookOpen,
  Check,
  Info,
} from 'lucide-react';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { CTASection } from '../components/CTASection';
import { TiffinMealListPreview } from '../components/tiffin/TiffinMealListPreview';
import { KhataLedgerPreview } from '../components/features/KhataLedgerPreview';
import './Tiffin.css';

const planCards = [
  {
    icon: ClipboardList,
    title: 'Organise tiffin plans',
    desc: 'Set up your service’s tiffin plans cleanly inside RestroRaj instead of tracking them on loose sheets.',
  },
  {
    icon: Users,
    title: 'Link customers to plans',
    desc: 'Keep every regular customer’s plan details alongside their account information and khata context.',
  },
  {
    icon: Sun,
    title: 'Feed lunch & dinner lists',
    desc: 'Separate daily meal sessions clearly so your kitchen and counter always work from structured lists.',
  },
];

const lunchSheet = [
  { name: 'Customer A (Sample)', plan: 'Sample Plan 1', note: 'No onion' },
  { name: 'Customer B (Sample)', plan: 'Sample Plan 2', note: 'Extra roti' },
  { name: 'Customer C (Sample)', plan: 'Sample Plan 1', note: 'Pickup' },
];

const dinnerSheet = [
  { name: 'Customer A (Sample)', plan: 'Sample Plan 1', note: 'Less spicy' },
  { name: 'Customer D (Sample)', plan: 'Sample Plan 2', note: 'Regular' },
];

export function Tiffin() {
  useEffect(() => {
    document.title = 'RestroRaj for Tiffin Services | Plans, Meal Lists & Khata';
    const metaDesc = document.querySelector('meta[name="description"]');
    const previousDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Tiffin service software for India: manage tiffin customers, plans, separate lunch and dinner lists, fixed or per-km delivery charges, and khata dues.'
      );
    }
    return () => {
      if (metaDesc && previousDesc) {
        metaDesc.setAttribute('content', previousDesc);
      }
    };
  }, []);

  return (
    <div className="tiffin-page">
      {/* A. Hero */}
      <section className="tiffin-hero section--dark">
        <div className="container tiffin-hero__grid">
          <div className="tiffin-hero__content">
            <span className="eyebrow eyebrow--dark">For Tiffin &amp; Meal Services</span>
            <h1>Every meal planned. Every customer accounted for.</h1>
            <p className="tiffin-hero__desc">
              Organise tiffin customers, meal plans, separate lunch and dinner lists, delivery
              charges, and khata accounts in one calm app built for daily tiffin operations.
            </p>
            <div className="tiffin-hero__actions">
              <Button to="/demo" variant="mint" size="lg">
                Book a Free Demo
                <ArrowRight size={17} aria-hidden="true" />
              </Button>
              <Button to="/features" variant="outline-dark" size="lg">
                Explore Features
              </Button>
            </div>
            <ul className="tiffin-hero__facts" aria-label="Core tiffin priorities">
              <li><Users size={13} aria-hidden="true" />Tiffin customers &amp; plans</li>
              <li><Sun size={13} aria-hidden="true" />Lunch &amp; dinner lists</li>
              <li><Truck size={13} aria-hidden="true" />Delivery charges</li>
              <li><BookOpen size={13} aria-hidden="true" />Khata ledger</li>
            </ul>
          </div>

          <div className="tiffin-hero__visual">
            <TiffinMealListPreview />
          </div>
        </div>
      </section>

      {/* B. Tiffin Customer Management */}
      <section className="section section--surface" id="customers">
        <div className="container tiffin-split">
          <div className="tiffin-copy">
            <span className="eyebrow">Tiffin Customers</span>
            <h2>Keep every customer record and account in one place.</h2>
            <p className="tiffin-lead">
              Replace scattered notebooks and chat threads with organised customer records tied
              directly to their tiffin details and khata balances.
            </p>
            <ul className="tiffin-checklist">
              <li>
                <span className="tiffin-check" aria-hidden="true"><Check size={14} /></span>
                <span>Dedicated records for regular tiffin customers alongside customer history.</span>
              </li>
              <li>
                <span className="tiffin-check" aria-hidden="true"><Check size={14} /></span>
                <span>Clear link between each customer account, their orders, and pending khata dues.</span>
              </li>
              <li>
                <span className="tiffin-check" aria-hidden="true"><Check size={14} /></span>
                <span>Optional customer notes and important dates such as birthdays and anniversaries.</span>
              </li>
            </ul>
          </div>

          <div className="tiffin-record-card" aria-label="Illustrative tiffin customer record">
            <div className="tiffin-record-head">
              <div>
                <strong>Customer A (Sample)</strong>
                <span>Illustrative customer record</span>
              </div>
              <span className="tiffin-pill">Sample</span>
            </div>
            <dl className="tiffin-record-dl">
              <div>
                <dt>Tiffin Plan</dt>
                <dd>Sample Plan 1</dd>
              </div>
              <div>
                <dt>Meal Sessions</dt>
                <dd>Lunch &amp; Dinner</dd>
              </div>
              <div>
                <dt>Delivery Setup</dt>
                <dd>Delivery charge applied (sample)</dd>
              </div>
              <div>
                <dt>Account</dt>
                <dd>Linked to Khata ledger</dd>
              </div>
            </dl>
            <p className="tiffin-record-note">Placeholder customer data for illustration only.</p>
          </div>
        </div>
      </section>

      {/* C. Tiffin Plans */}
      <section className="section" id="plans">
        <div className="container">
          <SectionHeading
            eyebrow="Tiffin Plans"
            title="Manage your tiffin plans without spreadsheet guesswork."
            description="Keep plan records organised inside RestroRaj alongside customer accounts and daily meal lists."
          />

          <div className="tiffin-plans-grid">
            {planCards.map((card) => {
              const Icon = card.icon;
              return (
                <article key={card.title} className="tiffin-plan-card">
                  <span className="tiffin-plan-icon" aria-hidden="true">
                    <Icon size={19} />
                  </span>
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                </article>
              );
            })}
          </div>

          <div className="tiffin-note">
            <Info size={16} aria-hidden="true" />
            <p>
              Plan names, meal structure, and pricing are set by each tiffin business for its own
              customers. Demo walkthroughs show how plans fit your workflow without assuming fixed
              durations or automated renewals.
            </p>
          </div>
        </div>
      </section>

      {/* D. Separate Lunch and Dinner Lists */}
      <section className="section section--alt" id="meal-lists">
        <div className="container">
          <SectionHeading
            eyebrow="Daily Meal Lists"
            title="Separate lunch and dinner lists at a glance."
            description="Give your kitchen and counter clear, distinct sheets for lunch and dinner—using sample data below for illustration."
            align="center"
          />

          <div className="tiffin-dual-sheets">
            <div className="tiffin-sheet">
              <div className="tiffin-sheet__head">
                <span className="tiffin-sheet__title">
                  <Sun size={16} aria-hidden="true" />
                  Lunch List (Sample)
                </span>
                <span className="tiffin-pill tabular-nums">{lunchSheet.length} entries</span>
              </div>
              <ul>
                {lunchSheet.map((row) => (
                  <li key={row.name}>
                    <div>
                      <strong>{row.name}</strong>
                      <span>{row.plan}</span>
                    </div>
                    <span className="tiffin-note-tag">{row.note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="tiffin-sheet">
              <div className="tiffin-sheet__head">
                <span className="tiffin-sheet__title">
                  <Moon size={16} aria-hidden="true" />
                  Dinner List (Sample)
                </span>
                <span className="tiffin-pill tabular-nums">{dinnerSheet.length} entries</span>
              </div>
              <ul>
                {dinnerSheet.map((row) => (
                  <li key={row.name}>
                    <div>
                      <strong>{row.name}</strong>
                      <span>{row.plan}</span>
                    </div>
                    <span className="tiffin-note-tag">{row.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="tiffin-caption">
            Illustrative sample lists only — not connected to a live backend.
          </p>
        </div>
      </section>

      {/* E. Delivery Charges */}
      <section className="section section--surface" id="delivery-charges">
        <div className="container tiffin-split">
          <div className="tiffin-copy">
            <span className="eyebrow">Delivery Charges</span>
            <h2>Include delivery charges cleanly on tiffin orders.</h2>
            <p className="tiffin-lead">
              Account for delivery orders using either a fixed charge or a per-kilometre charge, so
              totals match what your customers agreed to pay.
            </p>
          </div>

          <div className="tiffin-charge-grid" aria-label="Supported delivery charge modes">
            <div className="tiffin-charge-card">
              <span className="tiffin-plan-icon" aria-hidden="true">
                <Truck size={18} />
              </span>
              <h3>Fixed delivery charge</h3>
              <p>Apply a flat delivery amount for standard local tiffin drops.</p>
            </div>
            <div className="tiffin-charge-card">
              <span className="tiffin-plan-icon" aria-hidden="true">
                <Truck size={18} />
              </span>
              <h3>Per-km delivery charge</h3>
              <p>Calculate delivery charges based on distance where rates vary by area.</p>
            </div>
          </div>
        </div>
      </section>

      {/* F. Khata and Customer Dues */}
      <section className="section" id="khata">
        <div className="container tiffin-split tiffin-split--reverse">
          <div className="tiffin-visual">
            <KhataLedgerPreview />
          </div>

          <div className="tiffin-copy">
            <span className="eyebrow">Khata &amp; Customer Dues</span>
            <h2>Track credit balances, reminders, and ageing clearly.</h2>
            <p className="tiffin-lead">
              Many tiffin customers settle on a running credit account. RestroRaj keeps khata
              ledgers, pending balances, ageing, and payment reminders organised alongside daily
              orders.
            </p>
            <ul className="tiffin-checklist">
              <li>
                <span className="tiffin-check" aria-hidden="true"><Check size={14} /></span>
                <span>Customer credit ledger with running entries and outstanding balances.</span>
              </li>
              <li>
                <span className="tiffin-check" aria-hidden="true"><Check size={14} /></span>
                <span>Payment reminders and ageing visibility to follow up calmly on dues.</span>
              </li>
              <li>
                <span className="tiffin-check" aria-hidden="true"><Check size={14} /></span>
                <span>Daily orders, bills, printing, payments, and khata work even when the internet stops.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* G. Closing CTA */}
      <CTASection
        eyebrow="Free Demo"
        title="Make every day's tiffin operations easier to manage."
        description="Book a free demo to see how RestroRaj handles customers, plans, lunch and dinner lists, delivery charges, and khata."
        primaryLabel="Book a Free Demo"
        primaryTo="/demo"
        secondaryLabel="Explore All Features"
        secondaryTo="/features"
      />
    </div>
  );
}
