import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Utensils,
  Coffee,
  Zap,
  PackageCheck,
  Building2,
  Check,
  QrCode,
  GitMerge,
  Undo2,
  CalendarClock,
  Gift,
  Percent,
  Hash,
  Search,
  Truck,
  Sun,
  Moon,
  FileText,
  MessageCircle,
  LayoutDashboard,
  ShieldCheck,
  Plus,
  CupSoda,
  Sparkles,
  ShoppingBag,
  ArrowLeftRight,
  Boxes,
  ChevronRight,
  ChevronLeft,
  Receipt,
  Printer,
  Users,
  BookOpen,
  BarChart3,
  RotateCcw,
} from 'lucide-react';
import { BrandLogo } from '../components/shared/BrandLogo';
import { CTASection } from '../components/shared/CTASection';
import { Button } from '../components/shared/Button';
import { RestaurantScene } from '../components/businesses/RestaurantScene';
import { CafeScene } from '../components/businesses/CafeScene';
import { QsrScene } from '../components/businesses/QsrScene';
import { TiffinScene } from '../components/businesses/TiffinScene';
import { MultiBranchScene } from '../components/businesses/MultiBranchScene';
import { FoodStreet } from '../components/businesses/FoodStreet';
import './Features.css';
import './Businesses.css';

const SHARED_CORE = [
  { label: 'Offline GST billing', Icon: Receipt },
  { label: 'Kitchen slips (KOT)', Icon: Printer },
  { label: 'Stock updates', Icon: Boxes },
  { label: 'Staff and salary', Icon: Users },
  { label: 'Customer khata', Icon: BookOpen },
  { label: '19 PDF/Excel reports', Icon: BarChart3 },
];

const QSR_MENU = [
  { name: 'Aloo Tikki Chaat', code: 'at', price: '₹90' },
  { name: 'Butter Naan Combo', code: 'bn', price: '₹180' },
  { name: 'Chole Bhature', code: 'cb', price: '₹140' },
  { name: 'Cold Coffee', code: 'cc', price: '₹120' },
  { name: 'Dal Tadka Bowl', code: 'dt', price: '₹150' },
  { name: 'Gulab Jamun (2 pcs)', code: 'gj', price: '₹70' },
  { name: 'Hakka Noodles', code: 'hn', price: '₹170' },
  { name: 'Idli Sambar', code: 'is', price: '₹90' },
  { name: 'Jeera Rice Bowl', code: 'jr', price: '₹130' },
  { name: 'Kachori Plate', code: 'kp', price: '₹60' },
  { name: 'Masala Dosa', code: 'md', price: '₹130' },
  { name: 'Masala Chai', code: 'mc', price: '₹40' },
  { name: 'Paneer Tikka Roll', code: 'pt', price: '₹160' },
  { name: 'Pav Bhaji', code: 'pb', price: '₹130' },
  { name: 'Rajma Chawal', code: 'rc', price: '₹150' },
  { name: 'Samosa (2 pcs)', code: 'sm', price: '₹50' },
  { name: 'Veg Biryani', code: 'vb', price: '₹190' },
];

const INITIAL_BRANCHES = {
  navrangpura: {
    name: 'Navrangpura',
    sales: 18450,
    orders: 64,
    stockNote: 'All items in stock',
    staff: '6 on shift',
    menuCount: '84 items',
  },
  satellite: {
    name: 'Satellite',
    sales: 14200,
    orders: 51,
    stockNote: 'Butter low (0.4 kg)',
    staff: '5 on shift',
    menuCount: '78 items',
  },
  prahladnagar: {
    name: 'Prahladnagar',
    sales: 11800,
    orders: 39,
    stockNote: 'All items in stock',
    staff: '4 on shift',
    menuCount: '72 items',
  },
};

function RestaurantsPreview({ activeFeature = 0, isAutoPlaying = false }) {
  return (
    <div className="gd-wrap">
      <RestaurantScene key={activeFeature} feature={activeFeature} />
      {isAutoPlaying && <span className="sr-only">Auto-advancing demo</span>}
    </div>
  );
}

function CafesPreview({ activeFeature = 0, isAutoPlaying = false }) {
  return (
    <div className="gd-wrap">
      <CafeScene key={activeFeature} feature={activeFeature} />
      {isAutoPlaying && <span className="sr-only">Auto-advancing demo</span>}
    </div>
  );
}

function QsrPreview({ activeFeature = 0, isAutoPlaying = false }) {
  return (
    <div className="gd-wrap">
      <QsrScene key={activeFeature} feature={activeFeature} />
      {isAutoPlaying && <span className="sr-only">Auto-advancing demo</span>}
    </div>
  );
}

function TiffinPreview({ activeFeature = 0, isAutoPlaying = false }) {
  return (
    <div className="gd-wrap">
      <TiffinScene key={activeFeature} feature={activeFeature} />
      {isAutoPlaying && <span className="sr-only">Auto-advancing demo</span>}
    </div>
  );
}

function MultiBranchPreview({ activeFeature = 0, isAutoPlaying = false }) {
  return (
    <div className="gd-wrap">
      <MultiBranchScene key={activeFeature} feature={activeFeature} />
      {isAutoPlaying && <span className="sr-only">Auto-advancing demo</span>}
    </div>
  );
}

const BUSINESS_SECTIONS = [
  {
    id: 'restaurants',
    param: 'restaurant',
    name: 'Restaurant',
    madeFor: 'Made for your restaurant',
    oneLine: 'Tables, kitchen slips, QR menu & split bills.',
    Icon: Utensils,
    tag: 'Dine-In Floor',
    headline: 'Keep dinner rush moving without table chaos.',
    intro:
      'Give captains, waiters, and the kitchen one shared view of every table. Guests order faster while staff stay in full control of every KOT and split bill.',
    features: [
      { Icon: Utensils, label: 'Live Table Status', desc: 'See free, dining, ready, and help-called tables.' },
      { Icon: QrCode, label: 'Table QR Ordering', desc: 'Guests order on phone; waiter confirms before KOT.' },
      { Icon: GitMerge, label: 'Join & Split Tables', desc: 'Merge group tables anytime with one-tap Undo.' },
      { Icon: CalendarClock, label: 'Bookings & Split Bills', desc: 'Hold 8:30 PM bookings and split Cash, UPI & Card.' },
    ],
    Preview: RestaurantsPreview,
  },
  {
    id: 'cafes',
    param: 'cafe',
    name: 'Café',
    madeFor: 'Made for your café',
    oneLine: 'Cup sizes, add-ons, loyalty points & happy hours.',
    Icon: Coffee,
    tag: 'Counter & Loyalty',
    headline: 'Fast cup sizes, add-ons, and regulars who return.',
    intro:
      'Ring up customised coffees in seconds without cluttering your menu. Reward repeat guests automatically with points, birthday offers, and happy hours.',
    features: [
      { Icon: CupSoda, label: 'Cup Size Pricing', desc: 'Small, Medium, and Large pricing on one item.' },
      { Icon: Sparkles, label: 'Extra Shot & Syrups', desc: 'Quick modifiers for espresso shots and milk swaps.' },
      { Icon: Gift, label: 'Loyalty & Celebrations', desc: 'Visit points plus birthday and anniversary offers.' },
      { Icon: Percent, label: 'Happy Hours & Coupons', desc: 'Scheduled afternoon discounts and promo codes.' },
    ],
    Preview: CafesPreview,
  },
  {
    id: 'qsr',
    param: 'qsr',
    name: 'QSR / Food Court',
    madeFor: 'Made for your QSR / food court',
    oneLine: 'Counter tokens, search by initials & separate queues.',
    Icon: Zap,
    tag: 'Express Counter',
    headline: 'Clear peak-hour queues in seconds, not minutes.',
    intro:
      'Built for high-speed counters where every second counts. Issue sequential tokens, search any dish by initials, and keep delivery fees automatic.',
    features: [
      { Icon: Hash, label: 'Counter Token Numbers', desc: 'Print #101, #102 tokens and mark orders Ready.' },
      { Icon: Search, label: 'Search by initials', desc: 'Type initials to pull up any dish immediately.' },
      { Icon: ShoppingBag, label: 'Separate Order Queues', desc: 'Keep Dine-in, Takeaway, and Delivery separated.' },
      { Icon: Truck, label: 'Delivery Fee Rules', desc: 'Use flat delivery fees or automatic ₹/km rates.' },
    ],
    Preview: QsrPreview,
  },
  {
    id: 'tiffin',
    param: 'tiffin',
    name: 'Tiffin & Catering',
    madeFor: 'Made for your tiffin & catering',
    oneLine: 'Lunch & dinner prep, monthly plans & party quotes.',
    Icon: PackageCheck,
    tag: 'Batches & Khata',
    headline: 'Run daily tiffins and big events from one list.',
    intro:
      'Keep morning lunch and evening dinner prep completely separate. Track monthly subscribers, catering advances, and pending Khata dues effortlessly.',
    features: [
      { Icon: Sun, label: 'Lunch & Dinner Prep', desc: 'Separate kitchen prep counts for morning and evening.' },
      { Icon: PackageCheck, label: 'Monthly Tiffin Plans', desc: 'Track active subscribers and renew easily.' },
      { Icon: FileText, label: 'Party & Event Quotes', desc: 'Send catering estimates and record advance payments.' },
      { Icon: MessageCircle, label: 'Monthly Khata Dues', desc: 'Send payment reminders and mark balances paid.' },
    ],
    Preview: TiffinPreview,
  },
  {
    id: 'multi-branch',
    param: 'multi-branch',
    name: 'Multi-Branch',
    madeFor: 'Made for your multi-branch',
    oneLine: 'One owner login across all your outlets.',
    Icon: Building2,
    tag: 'All Outlets',
    headline: 'Every outlet separate. All your numbers together.',
    intro:
      'Manage all your outlets from a single owner login without mixing up their menus or stock. Compare live branch sales and control what staff see.',
    features: [
      { Icon: LayoutDashboard, label: 'One Owner Login', desc: 'Combined sales and order totals across all outlets.' },
      { Icon: ArrowLeftRight, label: 'Compare & Switch Fast', desc: 'Jump between outlets to inspect live numbers.' },
      { Icon: Boxes, label: 'Separate Menus & Stock', desc: 'Independent prices, inventory, and staff per shop.' },
      { Icon: ShieldCheck, label: 'Permissions & Log', desc: 'Limit helper price views with a live activity log.' },
    ],
    Preview: MultiBranchPreview,
  },
];

const TYPE_PARAM_TO_ID = {
  restaurant: 'restaurants',
  restaurants: 'restaurants',
  cafe: 'cafes',
  cafes: 'cafes',
  qsr: 'qsr',
  tiffin: 'tiffin',
  'multi-branch': 'multi-branch',
};

export function Businesses() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawType = (searchParams.get('type') || '').toLowerCase();
  const chosenId = TYPE_PARAM_TO_ID[rawType] || null;
  const activeBiz = BUSINESS_SECTIONS.find((b) => b.id === chosenId) || null;
  const PreviewComponent = activeBiz?.Preview || null;

  const [activeFeature, setActiveFeature] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [replayNonce, setReplayNonce] = useState(0);
  const pendingScrollRef = useRef(false);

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

  // Sync URL param changes (including browser Back/Forward & direct /cafes links)
  useEffect(() => {
    setActiveFeature(0);
    setAutoPlay(true);
    setReplayNonce(0);
    if (chosenId && pendingScrollRef.current) {
      pendingScrollRef.current = false;
      window.requestAnimationFrame(() => {
        const el = document.getElementById('selected-business-showcase');
        if (el) {
          const prefersReduced =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
        }
      });
    }
  }, [chosenId]);

  useEffect(() => {
    if (!activeBiz || !autoPlay) {
      return undefined;
    }
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return undefined;
    }
    const timer = window.setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 4);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [activeBiz?.id, autoPlay]);

  const handleChooseBusiness = (biz) => {
    pendingScrollRef.current = true;
    setActiveFeature(0);
    setAutoPlay(true);
    setReplayNonce(0);
    setSearchParams({ type: biz.param });
  };

  const scrollToStreet = () => {
    const el = document.getElementById('food-street');
    if (el) {
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <div className="biz-page">
      <section className="section features-hero">
        <div className="container features-hero__inner whero-centered">
          <h1>One app, five ways to serve.</h1>
          <p className="features-hero__desc">
            Restaurant, café, counter, tiffin or many branches, RestroRaj fits how you work.
          </p>
          <div className="features-hero__actions">
            <Button variant="primary" size="md" onClick={scrollToStreet}>
              Find your setup
            </Button>
          </div>
        </div>
      </section>

      <FoodStreet
        businesses={BUSINESS_SECTIONS}
        selectedId={chosenId}
        onSelect={handleChooseBusiness}
      />

      {activeBiz && (
        <>
          <section
            id="selected-business-showcase"
            className="swif-section biz-showcase-band biz-revealed-fade"
          >
            <div className="container">
              <div className="swif-split">
                <div className="swif-story">
                  <h2 className="swif-biz-title">{activeBiz.madeFor}</h2>
                  <p className="swif-biz-subtitle">{activeBiz.headline}</p>
                  <p className="swif-story__intro">{activeBiz.intro}</p>

              <ul className="swif-static-features biz-feat-cards">
                {activeBiz.features.map(({ Icon, label, desc }, idx) => {
                  const isCurrent = activeFeature === idx;
                  return (
                    <li key={label} className="biz-feat-cards__item">
                      <button
                        type="button"
                        className={`biz-feat-card ${isCurrent ? 'is-active' : ''}`}
                        onClick={() => {
                          setActiveFeature(idx);
                          setAutoPlay(false);
                          setReplayNonce((n) => n + 1);
                        }}
                        aria-pressed={isCurrent}
                      >
                        <div className="biz-feat-card__top">
                          <span className="swif-static-feature__icon" aria-hidden="true">
                            <Icon size={17} />
                          </span>
                          <div className="swif-static-feature__copy">
                            <strong>{label}</strong>
                            <span>{desc}</span>
                          </div>
                        </div>
                        {isCurrent && autoPlay && (
                          <span
                            key={`${activeFeature}-${replayNonce}`}
                            className="biz-feat-card__progress"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
              <p className="biz-feat-mobile-desc" aria-live="polite">
                {activeBiz.features[activeFeature]?.desc}
              </p>
            </div>

            <div className="swif-dash-col visual-panel">
              {PreviewComponent && (
                <PreviewComponent
                  activeFeature={activeFeature}
                  isAutoPlaying={autoPlay}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* BELOW: Every business also gets */}
      <section className="biz-core-band">
        <div className="container biz-core-band__inner">
          <div className="biz-core-band__head">
            <h2 className="biz-core-band__label">Every business also gets</h2>
            <p className="biz-core-band__sub">
              Every plan runs on the same offline-ready RestroRaj core.
            </p>
          </div>
          <div className="biz-core-grid">
            {SHARED_CORE.map(({ label, Icon }) => (
              <div key={label} className="biz-core-item">
                <span className="biz-core-item__icon" aria-hidden="true">
                  <Icon size={15} />
                </span>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

          {/* Demo section carrying chosen business type */}
          <CTASection
            eyebrow="Free Demo"
            title={`See RestroRaj configured for your ${activeBiz.name.toLowerCase()}.`}
            description="Send us a photo of your menu and we will walk through the exact setup for your counter."
            primaryTo={`/demo?type=${activeBiz.param}`}
          />
        </>
      )}
    </div>
  );
}
