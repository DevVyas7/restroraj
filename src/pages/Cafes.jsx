import React, { useEffect } from 'react';
import {
  ArrowRight,
  Zap,
  ShoppingBag,
  Search,
  Hash,
  Check,
  Gift,
  Tag,
  CalendarHeart,
  History,
  BarChart3,
  CreditCard,
  ClipboardCheck,
} from 'lucide-react';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { CTASection } from '../components/CTASection';
import { CafeOrderPreview } from '../components/cafes/CafeOrderPreview';
import { KhataLedgerPreview } from '../components/features/KhataLedgerPreview';
import { SalesReportsShowcase } from '../components/showcases/SalesReportsShowcase';
import './Cafes.css';

const fastOrderingCards = [
  {
    icon: Zap,
    title: 'Quick counter orders',
    desc: 'Keep the morning coffee queue moving with fast item entry built for busy café counters.',
  },
  {
    icon: ShoppingBag,
    title: 'Dine-in, takeaway & delivery',
    desc: 'Take café, parcel, and delivery orders in one app, with fixed or per-km delivery charges.',
  },
  {
    icon: Search,
    title: 'Menu search by initials',
    desc: 'Type short initials to jump straight to drinks or snacks instead of scrolling long lists.',
  },
  {
    icon: Hash,
    title: 'Optional QSR tokens',
    desc: 'Issue counter tokens when pickup rush picks up, so guests collect the right drink calmly.',
  },
];

const menuTags = [
  { label: 'Veg', cls: 'veg' },
  { label: 'Non-veg', cls: 'nonveg' },
  { label: 'Egg', cls: 'egg' },
  { label: 'Jain', cls: 'tag' },
  { label: 'Vegan', cls: 'tag' },
  { label: 'Bestseller', cls: 'tag' },
];

const loyaltyPoints = [
  {
    icon: History,
    title: 'Customer history',
    desc: 'See repeat visits and past orders alongside credit balances inside the same customer profile.',
  },
  {
    icon: Gift,
    title: 'Loyalty points',
    desc: 'Reward repeat café visitors with loyalty points configured for your own business rules.',
  },
  {
    icon: Tag,
    title: 'Coupons & happy hours',
    desc: 'Run targeted coupons and happy-hour promotions to fill quieter afternoon hours.',
  },
  {
    icon: CalendarHeart,
    title: 'Birthdays, anniversaries & automatic wishes',
    desc: 'Store important customer dates and send automatic wishes and offers.',
  },
];

const perfCards = [
  {
    icon: BarChart3,
    title: 'Best-selling items',
    desc: 'Spot which coffees, teas, and bakery items drive daily orders across your menu.',
  },
  {
    icon: CreditCard,
    title: 'Payment breakdowns',
    desc: 'See sales split clearly by cash, UPI, card, and khata alongside 19 built-in reports (PDF/Excel).',
  },
  {
    icon: ClipboardCheck,
    title: 'Day-close cash & stock counts',
    desc: 'Close each day with counted cash and a blind stock count to catch shortages early.',
  },
];

export function Cafes() {
  useEffect(() => {
    document.title = 'RestroRaj for Cafés | Fast Orders, Sizes, Loyalty & Coupons';
    const metaDesc = document.querySelector('meta[name="description"]');
    const previousDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Café billing software for coffee shops and bakeries: fast orders, sizes and add-ons, loyalty points, coupons, happy hours, and day-close sales reports.'
      );
    }
    return () => {
      if (metaDesc && previousDesc) {
        metaDesc.setAttribute('content', previousDesc);
      }
    };
  }, []);

  return (
    <div className="cafes-page">
      {/* B. Hero */}
      <section className="cafes-hero section--dark">
        <div className="container cafes-hero__grid">
          <div className="cafes-hero__content">
            <span className="eyebrow eyebrow--dark">For Cafés, Coffee Shops &amp; Bakeries</span>
            <h1>Keep the orders flowing. Keep customers coming back.</h1>
            <p className="cafes-hero__desc">
              Handle fast counter orders, sizes, add-ons, loyalty points, and coupons in one calm
              app designed to keep peak café hours smooth and regulars returning.
            </p>
            <div className="cafes-hero__actions">
              <Button to="/demo" variant="mint" size="lg">
                Book a Free Demo
                <ArrowRight size={17} aria-hidden="true" />
              </Button>
              <Button to="/features" variant="outline-dark" size="lg">
                Explore All Features
              </Button>
            </div>
          </div>

          <div className="cafes-hero__visual">
            <CafeOrderPreview />
          </div>
        </div>
      </section>

      {/* C. Fast Café Ordering */}
      <section className="section section--surface" id="fast-orders">
        <div className="container">
          <SectionHeading
            eyebrow="Fast Café Ordering"
            title="Built for quick drinks, bakery items, and steady queues."
            description="Record customised café orders cleanly without slowing down the counter—whether guests sit inside, take away, or order for delivery."
          />

          <div className="cafes-card-grid">
            {fastOrderingCards.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="cafes-card">
                  <span className="cafes-card__icon" aria-hidden="true">
                    <Icon size={19} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* D. Sizes, Add-ons & Menu Flexibility */}
      <section className="section" id="sizes-addons">
        <div className="container cafes-split">
          <div className="cafes-copy">
            <span className="eyebrow">Sizes, Add-Ons &amp; Menu Tags</span>
            <h2>Record exactly what every customer ordered.</h2>
            <p className="cafes-lead">
              Every cup and pastry comes with preferences. Keep sizes, add-ons, preparation notes,
              and dietary labels clear so the counter and kitchen always stay aligned.
            </p>
            <ul className="cafes-checklist">
              <li>
                <span className="cafes-check" aria-hidden="true"><Check size={14} /></span>
                <span>Offer multiple sizes for drinks and snacks right from the order screen.</span>
              </li>
              <li>
                <span className="cafes-check" aria-hidden="true"><Check size={14} /></span>
                <span>Attach add-ons, customisations, and special preparation notes to any item.</span>
              </li>
              <li>
                <span className="cafes-check" aria-hidden="true"><Check size={14} /></span>
                <span>Label your menu clearly with veg, non-veg, egg marks, and tags like Jain, Vegan, and Bestseller.</span>
              </li>
            </ul>
            <div className="cafes-cta-inline">
              <Button to="/features#menu-management" variant="secondary">
                See menu management details
                <ArrowRight size={15} aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="cafes-meta-card" aria-label="Café menu marks and tags guide">
            <h3>Dietary marks &amp; café menu tags</h3>
            <p>Help guests and new counter staff spot the right option immediately.</p>
            <div className="cafes-tag-grid">
              {menuTags.map((t) => (
                <div key={t.label} className="cafes-tag-chip">
                  {t.cls !== 'tag' && <i className={`cafes-diet cafes-diet--${t.cls}`} aria-hidden="true" />}
                  <span>{t.label}</span>
                </div>
              ))}
            </div>
            <div className="cafes-meta-footer">
              Add your menu from a photo in Gujarati, Hindi, or English, review before saving, and
              update many prices at once with undo.
            </div>
          </div>
        </div>
      </section>

      {/* E. Bring Customers Back */}
      <section className="section section--alt" id="loyalty">
        <div className="container cafes-split cafes-split--reverse">
          <div className="cafes-visual">
            <KhataLedgerPreview />
          </div>

          <div className="cafes-copy">
            <span className="eyebrow">Loyalty &amp; Repeat Visits</span>
            <h2>Bring regulars back with points, coupons, and happy hours.</h2>
            <p className="cafes-lead">
              Keep customer records, loyalty points, promotions, and special occasions in one place
              so turning first-time visitors into regulars feels natural.
            </p>
            <div className="cafes-loyalty-list">
              {loyaltyPoints.map((pt) => {
                const Icon = pt.icon;
                return (
                  <div key={pt.title} className="cafes-loyalty-item">
                    <span className="cafes-loyalty-icon" aria-hidden="true">
                      <Icon size={17} />
                    </span>
                    <div>
                      <h3>{pt.title}</h3>
                      <p>{pt.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* F. Know Your Café's Performance */}
      <section className="section section--surface" id="performance">
        <div className="container">
          <SectionHeading
            eyebrow="Café Performance"
            title="Know your best sellers and daily cash before locking up."
            description="Review sales reports, payment breakdowns, and day-close counts without spending late nights tallying paper receipts."
            align="center"
          />

          <div className="cafes-block">
            <SalesReportsShowcase />
          </div>

          <div className="cafes-perf-grid">
            {perfCards.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="cafes-card cafes-card--light">
                  <span className="cafes-card__icon" aria-hidden="true">
                    <Icon size={19} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* G. Closing CTA */}
      <CTASection
        eyebrow="Free Demo"
        title="Make every café order count."
        description="Send us a photo of your café menu and see how RestroRaj fits your counter in a free demo."
        primaryLabel="Book a Free Demo"
        primaryTo="/demo"
        secondaryLabel={null}
      />
    </div>
  );
}
