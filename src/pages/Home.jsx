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
import { Button } from '../components/Button';
import { CTASection } from '../components/CTASection';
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

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.v3-hero__top > *', {
          y: 16,
          opacity: 0,
          duration: 0.48,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });

        gsap.from('.v3-hero__stage', {
          y: 22,
          opacity: 0,
          duration: 0.6,
          delay: 0.14,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });

        gsap.utils.toArray('[data-v3-reveal]').forEach((el) => {
          gsap.from(el, {
            y: 20,
            opacity: 0,
            duration: 0.5,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          });
        });
      }, pageRef);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={pageRef} className="home-v3">
      {/* 1. Hero — Watch RestroRaj Work Immediately */}
      <section className="v3-hero section--dark">
        <div className="container v3-hero__grid">
          <div className="v3-hero__top">
            <h1>Run your restaurant like a king.</h1>
            <p>Orders, kitchen, bills, stock, staff &amp; khata, even without internet.</p>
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

          <div className="v3-hero__stage">
            <HeroFilmCanvas />
          </div>
        </div>
      </section>

      {/* 2. Printed menu to app */}
      <section className="section v3-band" id="menu-photo">
        <div className="container v3-split v3-split--reverse" data-v3-reveal>
          <div className="v3-split__visual">
            <MenuPhotoVisual />
          </div>
          <div className="v3-split__text">
            <h2>Printed menu to app</h2>
            <p>Take a photo of your menu in Gujarati, Hindi or English. Check the items, then save.</p>
          </div>
        </div>
      </section>

      {/* 3. Every table, right in front of you */}
      <section className="section v3-band" id="tables-screen">
        <div className="container" data-v3-reveal>
          <div className="v3-head v3-head--center">
            <h2>Every table, right in front of you.</h2>
          </div>
          <HeroTablesVisual />
        </div>
      </section>

      {/* 4. One order. Six real moments. */}
      <section className="section section--surface v3-band" id="how-it-works">
        <div className="container" data-v3-reveal>
          <div className="v3-head v3-head--center">
            <h2>One order. Six real moments.</h2>
          </div>
          <RestroScrollJourney />
        </div>
      </section>

      {/* 5. No internet? Keep billing. */}
      <section className="section section--alt v3-band" id="offline-billing">
        <div className="container v3-split" data-v3-reveal>
          <div className="v3-split__text">
            <h2>No internet? Keep billing.</h2>
            <p>
              Print GST bills and save every order on your counter even when Wi-Fi drops. Everything syncs when internet returns.
            </p>
          </div>
          <div className="v3-split__visual">
            <OfflineVisualDemo />
          </div>
        </div>
      </section>

      {/* 6. Never forget who owes you */}
      <section className="section v3-band" id="khata-ledger">
        <div className="container v3-split v3-split--reverse" data-v3-reveal>
          <div className="v3-split__visual">
            <KhataVisual />
          </div>
          <div className="v3-split__text">
            <h2>Never forget who owes you</h2>
            <p>Track who owes money, how many days it is pending, and send reminders cleanly.</p>
          </div>
        </div>
      </section>

      {/* 7. Close the day with confidence */}
      <section className="section section--surface v3-band" id="money-summary">
        <div className="container v3-split" data-v3-reveal>
          <div className="v3-split__text">
            <h2>Close the day with confidence</h2>
            <p>
              Check today&apos;s total by cash, UPI, card and khata. At closing, count cash and stock blindly to catch any shortage right away.
            </p>
          </div>
          <div className="v3-split__visual">
            <DaySummaryVisual />
          </div>
        </div>
      </section>

      {/* 4. Everything in One Place (Visual Left, Text Right) */}
      <section className="section v3-band" id="features">
        <div className="container v3-split v3-split--reverse" data-v3-reveal>
          <div className="v3-split__visual">
            <OneAppBento />
          </div>
          <div className="v3-split__text">
            <h2>One app for everything.</h2>
            <p>
              Tables, kitchen slips, GST bills, stock, khata, staff, reports, and all your branches connected in one place.
            </p>
            <div className="v3-split__cta">
              <Button to="/features" variant="secondary">
                See all features
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Made for Different Businesses */}
      <section className="section section--surface v3-band" id="who-its-for">
        <div className="container" data-v3-reveal>
          <div className="v3-head v3-head--center">
            <h2>Made for how you serve.</h2>
          </div>
          <div className="v3-biz-grid" data-scroll-stagger>
            {businessTiles.map((b) => {
              const Icon = b.icon;
              return (
                <Link key={b.to} to={b.to} className="v3-biz-tile">
                  <span className="v3-biz-icon" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <strong>{b.name}</strong>
                  <span className="v3-biz-tag">{b.tag}</span>
                  <span className="v3-biz-cta">
                    Explore
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Getting Started — 4 Linked Textual Setup Steps */}
      <section className="section v3-band" id="setup-steps">
        <div className="container" data-v3-reveal>
          <div className="v3-head v3-head--center">
            <h2>Start in 4 simple steps.</h2>
          </div>

          <div className="v3-setup-grid" data-scroll-stagger aria-label="4-step RestroRaj setup process">
            {setupSteps.map((step) => (
              <article key={step.num} className="v3-setup-item">
                <span className="v3-setup-item__num">{step.num}</span>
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

      {/* 7. Final CTA */}
      <CTASection
        eyebrow="Free Demo"
        title="See RestroRaj with your own menu."
        description="Send a photo of your menu."
        primaryLabel="Book a free demo"
        primaryTo="/demo"
        secondaryLabel="Chat on WhatsApp"
        secondaryTo="/demo#direct-contact"
      />
    </div>
  );
}
