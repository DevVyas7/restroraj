import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  MessageCircle,
  WifiOff,
  Check,
  QrCode,
  Receipt,
  Package,
  Users,
} from 'lucide-react';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { FeatureCard } from '../components/FeatureCard';
import { IndustryCard } from '../components/IndustryCard';
import { FAQAccordion } from '../components/FAQAccordion';
import { CTASection } from '../components/CTASection';
import { HeroLivePOS } from '../components/showcases/HeroLivePOS';
import { WorkflowJourney } from '../components/showcases/WorkflowJourney';
import { OfflineSyncShowcase } from '../components/showcases/OfflineSyncShowcase';
import { QRPhoneShowcase } from '../components/showcases/QRPhoneShowcase';
import { KitchenBoardShowcase } from '../components/showcases/KitchenBoardShowcase';
import { BillingReceiptShowcase } from '../components/showcases/BillingReceiptShowcase';
import { InventoryDeductionShowcase } from '../components/showcases/InventoryDeductionShowcase';
import { StaffScheduleShowcase } from '../components/showcases/StaffScheduleShowcase';
import { SalesReportsShowcase } from '../components/showcases/SalesReportsShowcase';
import { MultiBranchHubShowcase } from '../components/showcases/MultiBranchHubShowcase';
import { mainFeatures } from '../data/features';
import { industries } from '../data/industries';
import { faqs } from '../data/faqs';
import './Home.css';

gsap.registerPlugin(ScrollTrigger);

const heroWords = ['Run', 'your', 'restaurant', 'like', 'a', 'king.'];

export function Home() {
  const pageRef = useRef(null);

  useEffect(() => {
    document.title = 'RestroRaj | Restaurant billing software that works offline';

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        heroTl
          .from('.hero__eyebrow', { y: 14, opacity: 0, duration: 0.45 })
          .from('.hero-word', { y: 24, opacity: 0, duration: 0.52, stagger: 0.055 }, '-=0.22')
          .from('.hero__desc', { y: 16, opacity: 0, duration: 0.45 }, '-=0.28')
          .from('.hero__actions', { y: 14, opacity: 0, duration: 0.4 }, '-=0.28')
          .from('.hero__highlights li', { y: 10, opacity: 0, duration: 0.35, stagger: 0.06 }, '-=0.24')
          .from('.hero__visual', { y: 22, opacity: 0, duration: 0.65 }, '-=0.58');

        gsap.utils.toArray('[data-reveal]').forEach((el) => {
          gsap.from(el, {
            y: 26,
            opacity: 0,
            duration: 0.62,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          });
        });

        gsap.utils.toArray('[data-stagger]').forEach((group) => {
          gsap.from(group.children, {
            y: 22,
            opacity: 0,
            duration: 0.52,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 86%',
              once: true,
            },
          });
        });
      }, pageRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={pageRef} className="home-page">
      {/* 1. Hero — Value Proposition & Live POS Preview */}
      <section className="hero section--dark">
        <div className="container hero__grid">
          <div className="hero__content">
            <span className="hero__eyebrow">
              <WifiOff size={14} aria-hidden="true" />
              Offline-ready restaurant management &amp; billing
            </span>
            <h1 className="hero__title">
              {heroWords.map((word, idx) => (
                <span key={idx} className="hero-word-mask">
                  <span className="hero-word">{word}</span>
                </span>
              ))}
            </h1>
            <p className="hero__desc">
              Orders, kitchen, GST bills, stock, staff and khata in one app. It keeps billing even
              when the internet stops.
            </p>
            <div className="hero__actions">
              <Button to="/demo" variant="mint" size="lg">
                Book a Free Demo
                <ArrowRight size={17} aria-hidden="true" />
              </Button>
              <Button to="/demo#whatsapp" variant="outline-dark" size="lg">
                <MessageCircle size={17} aria-hidden="true" />
                Chat on WhatsApp
              </Button>
            </div>
            <ul className="hero__highlights" aria-label="Core capabilities">
              <li>
                <Check size={15} aria-hidden="true" />
                Works without internet
              </li>
              <li>
                <Check size={15} aria-hidden="true" />
                Built for counter &amp; kitchen
              </li>
              <li>
                <Check size={15} aria-hidden="true" />
                Multi-branch ready
              </li>
            </ul>
          </div>

          <div className="hero__visual">
            <HeroLivePOS />
          </div>
        </div>
      </section>

      {/* 2. How It Works — Sticky 4-Stage Order Journey */}
      <section className="section section--surface" id="how-it-works">
        <div className="container">
          <div className="section-header-row" data-reveal>
            <SectionHeading
              eyebrow="How It Works"
              title="From table order to closed bill in one calm flow."
              description="Follow how a single order moves from customer entry through the kitchen to billing."
            />
            <Button to="/features#tables-orders" variant="secondary">
              Explore order flow
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>

          <WorkflowJourney />
        </div>
      </section>

      {/* 3. Offline Billing — Primary Product Differentiator */}
      <section className="section" id="offline-billing">
        <div className="container split-feature">
          <div className="split-feature__content" data-reveal>
            <span className="eyebrow">
              <WifiOff size={14} aria-hidden="true" />
              No Internet? Keep Billing.
            </span>
            <h2>When the Wi-Fi drops, your counter keeps moving.</h2>
            <p className="split-feature__lead">
              Take orders, print bills, and record payments offline. RestroRaj holds changes on your
              device and syncs them once your connection returns.
            </p>
            <div className="split-feature__cta">
              <Button to="/features#offline-vs-online" variant="secondary">
                See what works offline
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="split-feature__visual" data-reveal>
            <OfflineSyncShowcase />
          </div>
        </div>
      </section>

      {/* 4. QR Ordering — Concise Intro + 6-Step Preview */}
      <section className="section section--alt" id="qr-ordering">
        <div className="container split-feature split-feature--reverse">
          <div className="split-feature__visual split-feature__visual--center" data-reveal>
            <QRPhoneShowcase />
          </div>

          <div className="split-feature__content" data-reveal>
            <span className="eyebrow">
              <QrCode size={14} aria-hidden="true" />
              QR Ordering
            </span>
            <h2>Guests order from their phone. Staff confirm first.</h2>
            <p className="split-feature__lead">
              Table QR codes open your menu right in the browser—no app or login. Guests can order,
              call staff, or ask for the bill while your team approves orders before the kitchen.
            </p>
            <div className="split-feature__cta">
              <Button to="/features#qr-ordering" variant="secondary">
                Learn more about QR ordering
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Kitchen Management — Concise Intro + KDS Board */}
      <section className="section section--surface" id="kitchen-management">
        <div className="container">
          <div className="section-header-row" data-reveal>
            <SectionHeading
              eyebrow="Kitchen &amp; KOT"
              title="Keep cooks moving without paper slips."
              description="Confirmed orders appear on the kitchen screen or print as KOTs, so every dish moves cleanly from Waiting to Ready."
            />
            <Button to="/features#kitchen-management" variant="secondary">
              Learn more
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>

          <div className="showcase-block" data-reveal>
            <KitchenBoardShowcase />
          </div>
        </div>
      </section>

      {/* 6. GST Billing — Concise Intro + Receipt Preview */}
      <section className="section" id="billing">
        <div className="container split-feature">
          <div className="split-feature__content" data-reveal>
            <span className="eyebrow">
              <Receipt size={14} aria-hidden="true" />
              Billing &amp; Payments
            </span>
            <h2>Clear GST bills and quick counter checkout.</h2>
            <p className="split-feature__lead">
              Print bills with CGST and SGST breakdowns and record cash, UPI, card, split, or khata
              entries without slowing down the rush.
            </p>
            <div className="split-feature__cta">
              <Button to="/features#billing-payments" variant="secondary">
                See billing &amp; printing details
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="split-feature__visual" data-reveal>
            <BillingReceiptShowcase />
          </div>
        </div>
      </section>

      {/* 7. Inventory & Recipes — Concise Intro + Deduction Preview */}
      <section className="section section--alt" id="inventory">
        <div className="container split-feature split-feature--reverse">
          <div className="split-feature__visual" data-reveal>
            <InventoryDeductionShowcase />
          </div>

          <div className="split-feature__content" data-reveal>
            <span className="eyebrow">
              <Package size={14} aria-hidden="true" />
              Stock &amp; Recipes
            </span>
            <h2>Spot shortages before dinner service starts.</h2>
            <p className="split-feature__lead">
              Link ingredient recipes to your dishes so stock moves down with every sale, and keep
              supplier purchases in the same app.
            </p>
            <div className="split-feature__cta">
              <Button to="/features#stock-purchases" variant="secondary">
                Explore stock &amp; purchases
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Staff & Salary — Concise Intro + Shift Preview */}
      <section className="section section--surface" id="staff">
        <div className="container split-feature">
          <div className="split-feature__content" data-reveal>
            <span className="eyebrow">
              <Users size={14} aria-hidden="true" />
              Staff &amp; Salary
            </span>
            <h2>Your floor and kitchen team, tracked calmly.</h2>
            <p className="split-feature__lead">
              Replace scattered attendance notebooks with one place for shifts, attendance, advances,
              and monthly salary records.
            </p>
            <div className="split-feature__cta">
              <Button to="/features#staff-management" variant="secondary">
                Explore staff features
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="split-feature__visual" data-reveal>
            <StaffScheduleShowcase />
          </div>
        </div>
      </section>

      {/* 9. Sales Overview — Concise Intro + Reports Preview */}
      <section className="section" id="sales-overview">
        <div className="container">
          <div className="section-header-row" data-reveal>
            <SectionHeading
              eyebrow="Reports"
              title="Know where the money goes at closing time."
              description="Review sales by cash, UPI, card, and khata in seconds—with 19 built-in reports ready when you need deeper answers."
            />
            <Button to="/features#reports-control" variant="secondary">
              Explore all 19 reports
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>

          <div className="showcase-block" data-reveal>
            <SalesReportsShowcase />
          </div>
        </div>
      </section>

      {/* 10. Multi-Branch Management — Concise Intro + Hub Visual */}
      <section className="section section--alt" id="multi-branch">
        <div className="container">
          <div className="section-header-row" data-reveal>
            <SectionHeading
              eyebrow="Multi-Branch"
              title="Every branch, one login."
              description="Switch between outlets or see them side by side while keeping each branch’s staff, stock, and bills neatly separated."
            />
            <Button to="/features#multi-branch" variant="secondary">
              Learn more
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>

          <div className="showcase-block" data-reveal>
            <MultiBranchHubShowcase />
          </div>
        </div>
      </section>

      {/* 11. Core Platform Summary — 6 Quick Gateway Cards */}
      <section className="section section--surface" id="features">
        <div className="container">
          <div className="section-header-row" data-reveal>
            <SectionHeading
              eyebrow="Core Platform"
              title="Six connected areas. One restaurant app."
              description="Plus khata, menu photo import, bulk event orders, and tiffin lists—explore the full list on the Features page."
            />
            <Button to="/features" variant="primary">
              Explore all features
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>

          <div className="features-grid" data-stagger>
            {mainFeatures.map((feature) => (
              <FeatureCard key={feature.id} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* 12. Who It's For */}
      <section className="section" id="who-its-for">
        <div className="container">
          <div data-reveal>
            <SectionHeading
              eyebrow="Who It's For"
              title="Built for the way food businesses actually run."
              description="Adapt RestroRaj to match a dining room, café counter, quick-service outlet, daily tiffin kitchen, or multi-branch group."
            />
          </div>

          <div className="industries-grid" data-stagger>
            {industries.map((item) => (
              <IndustryCard key={item.id} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* 13. FAQ */}
      <section className="section section--surface" id="faq">
        <div className="container">
          <div data-reveal>
            <SectionHeading
              eyebrow="FAQ"
              title="Common questions about RestroRaj."
              description="Quick answers on offline billing, QR ordering, GST bills, hardware, and getting started."
              align="center"
            />
          </div>

          <div className="faq-wrapper" data-reveal>
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>

      {/* 14. Final CTA */}
      <CTASection />
    </div>
  );
}
