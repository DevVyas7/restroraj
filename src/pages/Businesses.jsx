import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Utensils,
  Coffee,
  Zap,
  PackageCheck,
  Building2,
  Check,
} from 'lucide-react';
import { Button } from '../components/Button';
import { CTASection } from '../components/CTASection';
import './Businesses.css';

const SHARED_CORE = [
  'Offline GST Billing',
  'Kitchen Slips (KOT)',
  'Auto Stock Updates',
  'Staff & Salary',
  'Customer Khata',
  '19 PDF/Excel Reports',
];

const BUSINESS_LIST = [
  {
    id: 'restaurants',
    name: 'Restaurants',
    short: 'Dine-in tables',
    icon: Utensils,
    points: [
      'See which tables are free, eating, ready, or waiting for bill',
      'Table QR ordering with waiter OK before kitchen',
      'Join & split tables anytime with Undo',
      'Table bookings & split-bill payments',
    ],
  },
  {
    id: 'cafes',
    name: 'Cafés',
    short: 'Cups & loyalty',
    icon: Coffee,
    points: [
      'Small, Medium & Large cup pricing',
      'Extra shot, syrups & milk add-on buttons',
      'Loyalty points, birthday & anniversary offers',
      'Happy-hour pricing & discount coupons',
    ],
  },
  {
    id: 'qsr',
    name: 'QSR & Food Courts',
    short: 'Counter tokens',
    icon: Zap,
    points: [
      '1-tap token numbers (#14, #15)',
      'Fast dish search by typing 2–3 letters',
      'Separate dine-in, takeaway & delivery orders',
      'Fixed or per-km delivery charges',
    ],
  },
  {
    id: 'tiffin',
    name: 'Tiffin & Catering',
    short: 'Lunch & dinner',
    icon: PackageCheck,
    points: [
      'Separate Lunch & Dinner kitchen prep lists',
      'Monthly tiffin subscriber plans & renewals',
      'Party & event quotations with advance tracking',
      'Monthly Khata dues & payment reminders',
    ],
  },
  {
    id: 'multi-branch',
    name: 'Multi-Branch',
    short: '2+ outlets',
    icon: Building2,
    points: [
      'One owner login for all branches together',
      'Compare branch sales or switch shops fast',
      'Separate stock, staff & menus per shop',
      'Staff access limits & activity history',
    ],
  },
];

const PRESETS = [
  { label: 'Dine-In + Tiffin', ids: ['restaurants', 'tiffin'] },
  { label: 'Café + QSR', ids: ['cafes', 'qsr'] },
  { label: 'Multi-Outlet Chain', ids: ['restaurants', 'qsr', 'multi-branch'] },
];

export function Businesses() {
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get('type');
  const validInitial = BUSINESS_LIST.some((b) => b.id === initialType)
    ? [initialType]
    : ['restaurants', 'tiffin'];

  const [picked, setPicked] = useState(validInitial);

  useEffect(() => {
    if (initialType && BUSINESS_LIST.some((b) => b.id === initialType)) {
      setPicked([initialType]);
    }
  }, [initialType]);

  useEffect(() => {
    document.title = 'Businesses | RestroRaj: Built for every food business';
    const metaDesc = document.querySelector('meta[name="description"]');
    const previousDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'See how RestroRaj connects Restaurants, Cafés, QSR counters, Tiffin services, and Multi-Branch outlets on one shared offline billing and kitchen core.'
      );
    }
    return () => {
      if (metaDesc && previousDesc) {
        metaDesc.setAttribute('content', previousDesc);
      }
    };
  }, []);

  const toggleItem = (id) => {
    setPicked((prev) => {
      if (prev.includes(id)) {
        return prev.length === 1 ? prev : prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
  };

  const selectedBusinesses = BUSINESS_LIST.filter((b) => picked.includes(b.id));

  return (
    <div className="biz-page">
      {/* Compact Hero */}
      <section className="section biz-hero">
        <div className="container biz-hero__inner">
          <h1>One app that fits your shop.</h1>
          <p className="biz-hero__desc">
            Pick one or more shop types below to see the tools RestroRaj gives you in one simple app.
          </p>
          <div className="biz-hero__actions">
            <Button to="/demo" variant="primary" size="md">
              Book a free demo
            </Button>
            <Button to="/features" variant="secondary" size="md">
              See all features
            </Button>
          </div>
        </div>
      </section>

      {/* Interactive Workspace Configurator (Design B) */}
      <section className="section biz-builder-band">
        <div className="container">
          <div className="biz-wrap">
            <div className="biz-left">
              <div className="biz-presets">
                <span className="biz-label">Quick Presets</span>
                <div className="biz-preset-row">
                  {PRESETS.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      className="biz-preset-btn"
                      onClick={() => setPicked(p.ids)}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="biz-cards" role="group" aria-label="Select one or more business types">
                {BUSINESS_LIST.map((b) => {
                  const Icon = b.icon;
                  const on = picked.includes(b.id);
                  return (
                    <button
                      key={b.id}
                      type="button"
                      aria-pressed={on}
                      className={`biz-toggle ${on ? 'is-checked' : ''}`}
                      onClick={() => toggleItem(b.id)}
                    >
                      <span className="biz-toggle__icon" aria-hidden="true">
                        <Icon size={16} />
                      </span>
                      <span className="biz-toggle__text">
                        <strong>{b.name}</strong>
                        <small>{b.short}</small>
                      </span>
                      <span className="biz-check" aria-hidden="true">
                        {on && <Check size={13} />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="biz-screen" aria-live="polite">
              <div className="biz-topbar">
                <div className="biz-brand">
                  <span className="biz-dot" aria-hidden="true" />
                  <strong>What you get in RestroRaj</strong>
                </div>
              </div>

              <div className="biz-body">
                {selectedBusinesses.map((b) => {
                  const Icon = b.icon;
                  return (
                    <div key={b.id} className="biz-module">
                      <div className="biz-module__head">
                        <span className="biz-module__title">
                          <Icon size={16} aria-hidden="true" />
                          <strong>{b.name}</strong>
                        </span>
                      </div>
                      <ul className="biz-list">
                        {b.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>

              <div className="biz-foot">
                <span>Included for every shop</span>
                <div className="biz-foot-pills">
                  {SHARED_CORE.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Free Demo"
        title="See RestroRaj configured for your shop."
        description="Send us a photo of your menu and we will walk through the exact setup for your counter."
      />
    </div>
  );
}
