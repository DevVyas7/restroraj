import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  MessageCircle,
  Utensils,
  Coffee,
  Zap,
  PackageCheck,
  Building2,
} from 'lucide-react';
import { Button } from '../components/shared/Button';
import { CTASection } from '../components/shared/CTASection';
import { FAQAccordion } from '../components/shared/FAQAccordion';
import { homeFaqs } from '../data/faqs';
import { HeroFilmCanvas } from '../components/film/HeroFilmCanvas';
import { HeroTablesVisual } from '../components/home/HeroTablesVisual';
import { MenuPhotoVisual } from '../components/home/MenuPhotoVisual';
import { DaySummaryVisual } from '../components/home/DaySummaryVisual';
import { KhataVisual } from '../components/home/KhataVisual';
import { RestroScrollJourney } from '../components/film/RestroScrollJourney';
import { OfflineVisualDemo } from '../components/film/OfflineVisualDemo';
import { OneAppBento } from '../components/film/OneAppBento';
import { useSiteScrollEffects } from '../hooks/useSiteScrollEffects';
import './Home.css';

gsap.registerPlugin(ScrollTrigger);

const businessTiles = [
  { to: '/businesses?type=restaurants', icon: Utensils, name: 'Restaurants', tag: 'Tables · Slips' },
  { to: '/businesses?type=cafes', icon: Coffee, name: 'Cafés', tag: 'Sizes · Points' },
  { to: '/businesses?type=qsr', icon: Zap, name: 'QSR', tag: 'Tokens · Fast' },
  { to: '/businesses?type=tiffin', icon: PackageCheck, name: 'Tiffin', tag: 'Lunch · Dinner' },
  { to: '/businesses?type=multi-branch', icon: Building2, name: 'Multi-Branch', tag: 'One Login' },
];

const setupSteps = [
  {
    num: '01',
    title: 'Tell us your shop type & size',
    points: [
      'Pick Restaurant, Café, QSR, Tiffin, or Multi-Branch',
      'Share how many outlets you run',
    ],
  },
  {
    num: '02',
    title: 'We create your business account',
    points: [
      'Menu items and tables set up for you',
      'Staff logins ready from day one',
    ],
  },
  {
    num: '03',
    title: 'Receive your app link & login keys',
    points: [
      'Get your app download link',
      'Receive login keys for your devices',
    ],
  },
  {
    num: '04',
    title: 'Start running your restaurant',
    points: [
      'Sign in once with your keys',
      'Take orders, print slips & make GST bills',
    ],
  },
];

export function Home() {
  const pageRef = useRef(null);
  useSiteScrollEffects(pageRef);

  useEffect(() => {
    document.title = 'RestroRaj | Restaurant billing software that works offline';
  }, []);

  return (
    <div ref={pageRef} className="home-v3">
      {/* 1. Hero — Watch RestroRaj Work Immediately */}
      <section className="v3-hero section--dark">
        <div className="container">
          <div className="v3-hero__grid">
            <div className="v3-hero__top" data-scroll-fade>
              <span className="eyebrow">Restaurant billing software</span>
              <h1>Run your restaurant like a king.</h1>
              <p>Take orders, send slips to the kitchen, print bills, and track stock, staff and khata, even when the internet is off.</p>
              <div className="v3-hero__actions">
                <Button to="/demo" variant="mint" size="lg">
                  Book a free demo
                </Button>
                <Button to="/demo#direct-contact" variant="outline-dark" size="lg">
                  <MessageCircle size={17} aria-hidden="true" />
                  Chat on WhatsApp
                </Button>
              </div>
            </div>

            <div className="v3-hero__stage" data-scroll-visual>
              <HeroFilmCanvas />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Printed menu to app */}
      <section className="section section--alt v3-band" id="menu-photo">
        <div className="container v3-split v3-split--reverse" data-v3-reveal>
          <div className="v3-split__visual v3-visual-panel" data-scroll-visual>
            <MenuPhotoVisual />
          </div>
          <div className="v3-split__text" data-scroll-fade>
            <h2>Printed menu to app</h2>
            <p>Snap a photo of your printed menu in Gujarati, Hindi or English. Check the items once and save.</p>
          </div>
        </div>
      </section>

      {/* 3. Your helper gets the order on their phone */}
      <section className="section v3-band v3-band--deep" id="tables-screen">
        <div className="container">
          <div className="v3-head" data-scroll-fade>
            <h2>Your helper gets the order on their phone</h2>
          </div>
          <div data-scroll-visual>
            <HeroTablesVisual />
          </div>
        </div>
      </section>

      {/* 4. What happens after a guest orders */}
      <section className="section section--alt v3-band" id="how-it-works">
        <div className="container">
          <div className="v3-head" data-scroll-fade>
            <h2>What happens after a guest orders</h2>
          </div>
          <RestroScrollJourney />
        </div>
      </section>

      {/* 5. No internet? Keep billing. (Deep Teal Section) */}
      <section className="section v3-band v3-band--deep" id="offline-billing">
        <div className="container v3-split">
          <div className="v3-split__text" data-scroll-fade>
            <h2>No internet? Keep billing.</h2>
            <p>
              Wi-Fi goes down? Keep taking orders and printing bills at the counter. Your data is
              stored locally for up to 5 hours. Connect to Wi-Fi once within 5 hours to sync it to
              the cloud.
            </p>
          </div>
          <div className="v3-split__visual" data-scroll-visual>
            <OfflineVisualDemo />
          </div>
        </div>
      </section>

      {/* 6. See who hasn't paid yet */}
      <section className="section v3-band" id="khata-ledger">
        <div className="container v3-split v3-split--reverse">
          <div className="v3-split__visual v3-visual-panel" data-scroll-visual>
            <KhataVisual />
          </div>
          <div className="v3-split__text" data-scroll-fade>
            <h2>See who hasn&apos;t paid yet</h2>
            <p>See every pending customer balance, how many days it&apos;s overdue, and send a reminder.</p>
          </div>
        </div>
      </section>

      {/* 7. Check your cash before you go home */}
      <section className="section v3-band" id="money-summary">
        <div className="container v3-split">
          <div className="v3-split__text" data-scroll-fade>
            <h2>Check your cash before you go home</h2>
            <p>
              See today&apos;s Cash, UPI, Card and Khata totals. Count your drawer and closing stock to spot any shortage right away.
            </p>
          </div>
          <div className="v3-split__visual v3-visual-panel" data-scroll-visual>
            <DaySummaryVisual />
          </div>
        </div>
      </section>

      {/* 8. One app for everything */}
      <section className="section v3-band" id="features">
        <div className="container v3-split v3-split--reverse">
          <div className="v3-split__visual v3-visual-panel" data-scroll-visual>
            <OneAppBento />
          </div>
          <div className="v3-split__text" data-scroll-fade>
            <h2>One app for everything.</h2>
            <p>
              Tables, kitchen slips, bills, stock, khata, staff and all your branches in one place.
            </p>
            <div className="v3-split__cta">
              <Button to="/features" variant="secondary">
                See all features
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. What kind of place do you run? (Deep Teal Section — unboxed list) */}
      <section className="section v3-band v3-band--deep" id="who-its-for">
        <div className="container">
          <div className="v3-head" data-scroll-fade>
            <h2>What kind of place do you run?</h2>
          </div>
          <div className="v3-biz-list" data-scroll-stagger>
            {businessTiles.map((b) => {
              const Icon = b.icon;
              return (
                <Link key={b.to} to={b.to} className="v3-biz-row">
                  <span className="v3-biz-row__icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <div className="v3-biz-row__copy">
                    <strong>{b.name}</strong>
                    <span>{b.tag}</span>
                  </div>
                  <span className="v3-biz-row__link">Explore</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Getting Started — 4 Linked Textual Setup Steps */}
      <section className="section section--alt v3-band" id="setup-steps">
        <div className="container">
          <div className="v3-head" data-scroll-fade>
            <h2>Start in 4 simple steps.</h2>
          </div>

          <div
            className="v3-setup-grid"
            aria-label="4-step RestroRaj setup process"
            data-scroll-stagger
          >
            <span className="v3-setup-line" data-scroll-line aria-hidden="true" />
            {setupSteps.map((step, idx) => (
              <article key={step.num} className="v3-setup-item">
                <span className="v3-setup-item__num" data-scroll-step={idx}>
                  {step.num}
                </span>
                <h3>{step.title}</h3>
                <ul className="v3-setup-points">
                  {step.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Questions owners ask */}
      <section className="section v3-band" id="faq" aria-labelledby="home-faq-heading">
        <div className="container">
          <div className="v3-head v3-head--center" data-scroll-fade>
            <h2 id="home-faq-heading">Questions owners ask</h2>
          </div>
          <FAQAccordion items={homeFaqs} />
        </div>
      </section>

      {/* 12. Final CTA */}
      <CTASection
        eyebrow="Free Demo"
        title="See RestroRaj with your own menu."
        description="Send us a photo of your menu and we'll set up a live demo for your place."
        primaryLabel="Book a free demo"
        primaryTo="/demo"
        secondaryLabel="Chat on WhatsApp"
        secondaryTo="/demo#direct-contact"
      />
    </div>
  );
}
