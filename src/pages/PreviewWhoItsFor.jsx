import React, { useEffect, useRef, useState } from 'react';
import {
  Utensils,
  Coffee,
  Zap,
  PackageCheck,
  Building2,
  ChevronLeft,
  ChevronRight,
  Check,
  QrCode,
  Split,
  CalendarClock,
  Receipt,
  CupSoda,
  Sparkles,
  Gift,
  Percent,
  Hash,
  Search,
  ShoppingBag,
  Truck,
  UtensilsCrossed,
  Repeat,
  FileText,
  BookOpen,
  LayoutDashboard,
  ArrowLeftRight,
  Boxes,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '../components/Button';
import { CTASection } from '../components/CTASection';
import './PreviewWhoItsFor.css';

const SHARED_CORE = [
  'Offline GST Billing',
  'Kitchen Slips (KOT)',
  'Auto Stock Updates',
  'Staff & Salary',
  'Customer Khata',
  '19 PDF/Excel Reports',
];

const BUSINESS_SECTIONS = [
  {
    id: 'restaurants',
    name: 'Restaurants',
    short: 'Dine-in tables & floor flow',
    icon: Utensils,
    features: [
      {
        title: 'Live table status',
        desc: 'See which tables are free, eating, food ready, or waiting for bill at a glance.',
        tag: 'Floor View',
        icon: Utensils,
      },
      {
        title: 'Table QR ordering',
        desc: 'Guests scan and order from their phone browser; waiter confirms before KOT prints.',
        tag: 'Waiter OK',
        icon: QrCode,
      },
      {
        title: 'Join & split tables',
        desc: 'Merge tables for big groups or split them anytime with one-tap Undo.',
        tag: 'With Undo',
        icon: Split,
      },
      {
        title: 'Bookings & split bills',
        desc: 'Hold table reservations and split final payments across Cash, UPI, and Card.',
        tag: 'Part Pay',
        icon: CalendarClock,
      },
    ],
  },
  {
    id: 'cafes',
    name: 'Cafés',
    short: 'Cups, add-ons & loyalty',
    icon: Coffee,
    features: [
      {
        title: 'Cup size pricing',
        desc: 'Small, Medium, and Large cup variants priced cleanly on one tap.',
        tag: 'S / M / L',
        icon: CupSoda,
      },
      {
        title: 'Quick add-on buttons',
        desc: 'Extra espresso shot, flavoured syrups, and oat/almond milk modifiers.',
        tag: 'Modifiers',
        icon: Sparkles,
      },
      {
        title: 'Loyalty & celebrations',
        desc: 'Reward repeat guests with points plus birthday and anniversary offers.',
        tag: 'Repeat Visits',
        icon: Gift,
      },
      {
        title: 'Happy hours & coupons',
        desc: 'Schedule time-based discounts and apply promo codes right at billing.',
        tag: 'Promos',
        icon: Percent,
      },
    ],
  },
  {
    id: 'qsr',
    name: 'QSR & Food Courts',
    short: 'Fast counter tokens',
    icon: Zap,
    features: [
      {
        title: '1-tap token numbers',
        desc: 'Issue sequential counter tokens (#14, #15) in seconds during rush hours.',
        tag: '#14 · #15',
        icon: Hash,
      },
      {
        title: '2-letter dish search',
        desc: 'Type 2–3 letters to pull up any item instantly without scrolling long menus.',
        tag: 'Fast Billing',
        icon: Search,
      },
      {
        title: 'Order type separation',
        desc: 'Keep dine-in, takeaway, and delivery queues cleanly separated.',
        tag: '3 Queues',
        icon: ShoppingBag,
      },
      {
        title: 'Flexible delivery fees',
        desc: 'Add fixed delivery charges or calculate automatically per kilometre.',
        tag: 'Per-km / Flat',
        icon: Truck,
      },
    ],
  },
  {
    id: 'tiffin',
    name: 'Tiffin & Catering',
    short: 'Lunch, dinner & events',
    icon: PackageCheck,
    features: [
      {
        title: 'Lunch & Dinner prep',
        desc: 'Separate kitchen prep lists for morning lunch and evening dinner batches.',
        tag: '2 Batches',
        icon: UtensilsCrossed,
      },
      {
        title: 'Monthly tiffin plans',
        desc: 'Track active subscribers, skipped meals, and upcoming plan renewals.',
        tag: 'Subscriptions',
        icon: Repeat,
      },
      {
        title: 'Party & event quotes',
        desc: 'Create catering quotations and record advance payments in one place.',
        tag: 'Advances',
        icon: FileText,
      },
      {
        title: 'Monthly Khata dues',
        desc: 'See pending customer balances and send WhatsApp payment reminders.',
        tag: 'Reminders',
        icon: BookOpen,
      },
    ],
  },
  {
    id: 'multi-branch',
    name: 'Multi-Branch',
    short: '2+ outlets, one view',
    icon: Building2,
    features: [
      {
        title: 'One owner login',
        desc: 'See live sales, cash, and pending dues across all outlets together.',
        tag: 'Central View',
        icon: LayoutDashboard,
      },
      {
        title: 'Compare & switch fast',
        desc: 'Compare branch performance side-by-side or jump into any shop in one tap.',
        tag: 'Multi-Outlet',
        icon: ArrowLeftRight,
      },
      {
        title: 'Separate per-shop setup',
        desc: 'Keep menus, prices, stock, and staff rosters independent for each branch.',
        tag: 'Isolated',
        icon: Boxes,
      },
      {
        title: 'Role limits & audit log',
        desc: 'Control what cashiers and helpers can see, with full activity history.',
        tag: 'Permissions',
        icon: ShieldCheck,
      },
    ],
  },
];

export function PreviewWhoItsFor() {
  const [activeId, setActiveId] = useState(BUSINESS_SECTIONS[0].id);
  const sectionRefs = useRef({});
  const railRefs = useRef({});

  useEffect(() => {
    document.title = 'Demo: Who It’s For (Scrollable Features) | RestroRaj';
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.dataset?.bizId) {
          setActiveId(visible[0].target.dataset.bizId);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.4, 0.7] }
    );

    Object.values(sectionRefs.current).forEach((el) => {
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const jumpToBusiness = (id) => {
    setActiveId(id);
    sectionRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollRail = (id, dir) => {
    const rail = railRefs.current[id];
    if (!rail) return;
    const step = Math.max(260, rail.clientWidth * 0.72);
    rail.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <div className="wif-demo">
      {/* Hero */}
      <section className="section wif-hero">
        <div className="container wif-hero__inner">
          <span className="eyebrow">Interactive Demo · Who It&apos;s For</span>
          <h1>Scroll through every tool built for your shop.</h1>
          <p className="wif-hero__desc">
            Pick a business type on the left (or scroll down) and swipe horizontally through each
            feature card.
          </p>
        </div>
      </section>

      {/* Mobile Sticky Jump Bar */}
      <nav className="wif-mobile-nav" aria-label="Jump to business type">
        <div className="container wif-mobile-nav__rail">
          {BUSINESS_SECTIONS.map((biz) => {
            const Icon = biz.icon;
            const isActive = activeId === biz.id;
            return (
              <button
                key={biz.id}
                type="button"
                className={`wif-pill ${isActive ? 'is-active' : ''}`}
                onClick={() => jumpToBusiness(biz.id)}
              >
                <Icon size={15} aria-hidden="true" />
                <span>{biz.name}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Sticky Split-Screen + Scrollable Feature Rails */}
      <section className="section wif-main">
        <div className="container wif-layout">
          {/* Sticky Left Sidebar */}
          <aside className="wif-sidebar" aria-label="Business types">
            <div className="wif-sidebar__card">
              <span className="wif-sidebar__eyebrow">Business Types</span>
              <ul className="wif-sidebar__list">
                {BUSINESS_SECTIONS.map((biz) => {
                  const Icon = biz.icon;
                  const isActive = activeId === biz.id;
                  return (
                    <li key={biz.id}>
                      <button
                        type="button"
                        className={`wif-nav-btn ${isActive ? 'is-active' : ''}`}
                        onClick={() => jumpToBusiness(biz.id)}
                      >
                        <span className="wif-nav-btn__icon" aria-hidden="true">
                          <Icon size={17} />
                        </span>
                        <span className="wif-nav-btn__copy">
                          <strong>{biz.name}</strong>
                          <small>{biz.short}</small>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>

          {/* Scrollable Right Column */}
          <div className="wif-feed">
            {BUSINESS_SECTIONS.map((biz) => {
              const BizIcon = biz.icon;
              return (
                <article
                  key={biz.id}
                  ref={(el) => {
                    sectionRefs.current[biz.id] = el;
                  }}
                  data-biz-id={biz.id}
                  id={`demo-${biz.id}`}
                  className="wif-section"
                >
                  <div className="wif-section__head">
                    <div className="wif-section__title">
                      <span className="wif-section__badge" aria-hidden="true">
                        <BizIcon size={18} />
                      </span>
                      <div>
                        <h2>{biz.name}</h2>
                        <p>{biz.short}</p>
                      </div>
                    </div>

                    <div className="wif-rail-controls" aria-label={`Scroll ${biz.name} features`}>
                      <button
                        type="button"
                        className="wif-arrow-btn"
                        aria-label={`Scroll ${biz.name} features left`}
                        onClick={() => scrollRail(biz.id, -1)}
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        className="wif-arrow-btn"
                        aria-label={`Scroll ${biz.name} features right`}
                        onClick={() => scrollRail(biz.id, 1)}
                      >
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  </div>

                  {/* Horizontally Scrollable Feature Strip */}
                  <div
                    ref={(el) => {
                      railRefs.current[biz.id] = el;
                    }}
                    className="wif-rail"
                    tabIndex={0}
                    role="region"
                    aria-label={`${biz.name} features`}
                  >
                    {biz.features.map((feat) => {
                      const FeatIcon = feat.icon;
                      return (
                        <div key={feat.title} className="wif-feat-card">
                          <div className="wif-feat-card__top">
                            <span className="wif-feat-card__icon" aria-hidden="true">
                              <FeatIcon size={18} />
                            </span>
                            <span className="wif-feat-card__tag">{feat.tag}</span>
                          </div>
                          <h3>{feat.title}</h3>
                          <p>{feat.desc}</p>
                        </div>
                      );
                    })}
                  </div>
                </article>
              );
            })}

            {/* Included Core Banner */}
            <div className="wif-core-box">
              <div className="wif-core-box__head">
                <Receipt size={18} aria-hidden="true" />
                <strong>Included for every business type</strong>
              </div>
              <div className="wif-core-pills">
                {SHARED_CORE.map((item) => (
                  <span key={item} className="wif-core-pill">
                    <Check size={13} aria-hidden="true" />
                    {item}
                  </span>
                ))}
              </div>
              <div className="wif-core-box__cta">
                <Button to="/businesses" variant="secondary" size="sm">
                  Compare with current page
                </Button>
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
