import React, { useEffect, useState } from 'react';
import {
  Utensils,
  Coffee,
  Zap,
  PackageCheck,
  Building2,
  Check,
  QrCode,
  Hash,
  Repeat,
} from 'lucide-react';
import { Button } from '../components/Button';
import { CTASection } from '../components/CTASection';
import './PreviewWhoItsForV2.css';

const BUSINESS_STORIES = [
  {
    id: 'restaurants',
    name: 'Restaurants',
    headline: 'Keep every dine-in table moving smoothly.',
    icon: Utensils,
    tone: 'light',
    previewTitle: 'Floor · 12 Tables',
    previewBadge: 'Dine-in',
    previewRows: [
      { label: 'Table 4 · Paneer Tikka, Naan', status: 'Helper 1 accepted', tone: 'ok' },
      { label: 'Table 6 · Cold Coffee', status: 'Help called', tone: 'warn' },
      { label: 'Table 7 · 4 guests (8:30 PM)', status: 'Reserved', tone: 'muted' },
    ],
    features: [
      {
        title: 'Live table status',
        desc: 'See which tables are free, eating, food ready, or waiting for the bill.',
      },
      {
        title: 'Table QR ordering',
        desc: 'Guests scan and order from their browser; your waiter confirms before it reaches the kitchen.',
      },
      {
        title: 'Join & split tables',
        desc: 'Merge tables for big groups or split them anytime with one-tap Undo.',
      },
      {
        title: 'Bookings & split bills',
        desc: 'Hold reservations and accept part payments across Cash, UPI, and Card.',
      },
    ],
  },
  {
    id: 'cafes',
    name: 'Cafés',
    headline: 'Fast cup sizes, add-ons, and repeat regulars.',
    icon: Coffee,
    tone: 'alt',
    previewTitle: 'Counter · Cold Brew',
    previewBadge: 'Sizes & Add-ons',
    previewRows: [
      { label: 'Cup Size: Medium (350 ml)', status: '₹180', tone: 'ok' },
      { label: 'Add-on: Extra Espresso + Oat Milk', status: '+₹70', tone: 'muted' },
      { label: 'Loyalty Member · 4th visit', status: '10% off', tone: 'ok' },
    ],
    features: [
      {
        title: 'Small, Medium & Large pricing',
        desc: 'Switch cup sizes in one tap without cluttering your menu.',
      },
      {
        title: 'Extra shot & syrup buttons',
        desc: 'Add milk swaps, syrups, and extra shots right on the order screen.',
      },
      {
        title: 'Loyalty & celebration offers',
        desc: 'Reward regulars with points plus birthday and anniversary discounts.',
      },
      {
        title: 'Happy hours & coupons',
        desc: 'Run afternoon happy-hour pricing and promo codes automatically.',
      },
    ],
  },
  {
    id: 'qsr',
    name: 'QSR & Food Courts',
    headline: 'Issue tokens and clear rush-hour queues fast.',
    icon: Zap,
    tone: 'light',
    previewTitle: 'Token Queue · Counter 1',
    previewBadge: 'Fast Billing',
    previewRows: [
      { label: 'Token #14 · 2 × Chole Bhature', status: 'Ready', tone: 'ok' },
      { label: 'Token #15 · 1 × Veg Biryani', status: 'Takeaway', tone: 'muted' },
      { label: 'Token #16 · 3 × Masala Chai', status: 'Delivery · +₹30', tone: 'warn' },
    ],
    features: [
      {
        title: '1-tap token numbers',
        desc: 'Print sequential counter tokens (#14, #15) in seconds during peak rush.',
      },
      {
        title: '2-letter dish search',
        desc: 'Type 2–3 letters to find any item immediately without scrolling.',
      },
      {
        title: 'Dine-in, takeaway & delivery',
        desc: 'Keep counter queues cleanly separated by order type.',
      },
      {
        title: 'Fixed or per-km delivery fees',
        desc: 'Apply flat delivery charges or calculate by distance automatically.',
      },
    ],
  },
  {
    id: 'tiffin',
    name: 'Tiffin & Catering',
    headline: 'Manage lunch, dinner, subscribers, and events.',
    icon: PackageCheck,
    tone: 'alt',
    previewTitle: 'Tiffin Batch · Lunch',
    previewBadge: 'Subscriptions',
    previewRows: [
      { label: 'Lunch Prep · 48 Veg Tiffins', status: '11:30 AM', tone: 'ok' },
      { label: 'Monthly Plan · 12 renewals due', status: 'Remind', tone: 'warn' },
      { label: 'Sharma Event · 120 plates', status: '₹10,000 adv', tone: 'muted' },
    ],
    features: [
      {
        title: 'Separate Lunch & Dinner prep',
        desc: 'Generate distinct kitchen prep counts for morning and evening batches.',
      },
      {
        title: 'Monthly tiffin plans',
        desc: 'Track active subscribers, skipped meals, and upcoming renewals.',
      },
      {
        title: 'Party & event quotations',
        desc: 'Send catering estimates and record advance payments in one place.',
      },
      {
        title: 'Monthly Khata dues',
        desc: 'See unpaid balances and send polite WhatsApp payment reminders.',
      },
    ],
  },
  {
    id: 'multi-branch',
    name: 'Multi-Branch',
    headline: 'Every outlet separate. All numbers together.',
    icon: Building2,
    tone: 'deep',
    previewTitle: 'Owner Hub · 3 Branches',
    previewBadge: 'Live Sync',
    previewRows: [
      { label: 'Navrangpura · ₹18,450 today', status: 'Open', tone: 'ok' },
      { label: 'Satellite · ₹14,200 today', status: 'Open', tone: 'ok' },
      { label: 'Prahladnagar · ₹11,800 today', status: '1 low stock', tone: 'warn' },
    ],
    features: [
      {
        title: 'One owner login',
        desc: 'View sales, cash, and pending dues across all branches together.',
      },
      {
        title: 'Compare & switch fast',
        desc: 'Compare branch performance side-by-side or jump into any outlet.',
      },
      {
        title: 'Separate menus, stock & staff',
        desc: 'Keep prices, inventory, and staff rosters independent per branch.',
      },
      {
        title: 'Staff permissions & history',
        desc: 'Limit what cashiers and helpers can see, with full activity logs.',
      },
    ],
  },
];

export function PreviewWhoItsForV2() {
  const [activeFeatIdx, setActiveFeatIdx] = useState({});

  useEffect(() => {
    document.title = 'Demo v2: Who It’s For (Visual Scroll Story) | RestroRaj';
  }, []);

  const selectFeature = (bizId, idx) => {
    setActiveFeatIdx((prev) => ({ ...prev, [bizId]: idx }));
  };

  return (
    <div className="wif2-page">
      <section className="section wif2-hero">
        <div className="container wif2-hero__inner">
          <span className="eyebrow">Separate Demo · Visual Scroll Story</span>
          <h1>Built for every kind of food business.</h1>
          <p className="wif2-hero__desc">
            Scroll down through each business type. Every section pairs a live shop preview with a
            scrollable list of its tools.
          </p>
          <div className="wif2-jump-row" aria-label="Jump to business">
            {BUSINESS_STORIES.map((b) => {
              const Icon = b.icon;
              return (
                <a key={b.id} href={`#story-${b.id}`} className="wif2-jump-pill">
                  <Icon size={14} aria-hidden="true" />
                  <span>{b.name}</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {BUSINESS_STORIES.map((biz, index) => {
        const BizIcon = biz.icon;
        const selectedIdx = activeFeatIdx[biz.id] ?? 0;
        const sectionClass =
          biz.tone === 'deep'
            ? 'section wif2-band wif2-band--deep'
            : biz.tone === 'alt'
              ? 'section section--alt wif2-band'
              : 'section wif2-band';

        return (
          <section key={biz.id} id={`story-${biz.id}`} className={sectionClass}>
            <div
              className={`container wif2-split ${index % 2 === 1 ? 'wif2-split--reverse' : ''}`}
            >
              {/* Sticky Visual Preview */}
              <div className="wif2-preview-col">
                <div className="wif2-preview-card">
                  <div className="wif2-preview-card__top">
                    <span className="wif2-preview-card__title">
                      <BizIcon size={16} aria-hidden="true" />
                      <strong>{biz.previewTitle}</strong>
                    </span>
                    <span className="wif2-preview-card__badge">{biz.previewBadge}</span>
                  </div>

                  <div className="wif2-preview-rows">
                    {biz.previewRows.map((row) => (
                      <div key={row.label} className="wif2-preview-row">
                        <span>{row.label}</span>
                        <span className={`wif2-status wif2-status--${row.tone}`}>{row.status}</span>
                      </div>
                    ))}
                  </div>

                  <div className="wif2-preview-foot">
                    <Check size={14} aria-hidden="true" />
                    <span>
                      Highlighted: <strong>{biz.features[selectedIdx]?.title}</strong>
                    </span>
                  </div>
                </div>
              </div>

              {/* Scrollable Feature List */}
              <div className="wif2-story-col">
                <span className="wif2-biz-tag">
                  <BizIcon size={15} aria-hidden="true" />
                  {biz.name}
                </span>
                <h2>{biz.headline}</h2>

                <div className="wif2-feat-scroll" role="list" aria-label={`${biz.name} features`}>
                  {biz.features.map((feat, idx) => {
                    const isSelected = idx === selectedIdx;
                    return (
                      <button
                        key={feat.title}
                        type="button"
                        role="listitem"
                        className={`wif2-feat-item ${isSelected ? 'is-selected' : ''}`}
                        onClick={() => selectFeature(biz.id, idx)}
                      >
                        <span className="wif2-feat-item__num">0{idx + 1}</span>
                        <div className="wif2-feat-item__copy">
                          <strong>{feat.title}</strong>
                          <p>{feat.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <CTASection
        eyebrow="Free Demo"
        title="See RestroRaj configured for your shop."
        description="Send us a photo of your menu and we will walk through the exact setup for your counter."
        primaryLabel="Book a free demo"
        primaryTo="/demo"
        secondaryLabel="Back to current page"
        secondaryTo="/businesses"
      />
    </div>
  );
}
