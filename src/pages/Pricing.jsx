import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Receipt,
  LayoutGrid,
  QrCode,
  Package,
  Users,
  BarChart3,
  Info,
} from 'lucide-react';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { CTASection } from '../components/CTASection';
import './Pricing.css';

const overviewItems = [
  {
    icon: Receipt,
    title: 'Billing & GST bills',
    desc: 'GST bills with CGST and SGST, cash, UPI and card recording, split and part payments, thermal/A4 printing.',
  },
  {
    icon: LayoutGrid,
    title: 'Tables, orders & kitchen',
    desc: 'Live floor states, dine-in, takeaway, delivery, QSR tokens, kitchen screen by waiting time, and KOT printing.',
  },
  {
    icon: QrCode,
    title: 'QR guest ordering',
    desc: 'Table and counter QR codes opening in the phone browser (no app or login), with staff confirmation before kitchen.',
  },
  {
    icon: Package,
    title: 'Stock & recipes',
    desc: 'Recipe-based stock reduction with each sale, low-stock alerts, supplier purchases, dues, and purchase orders.',
  },
  {
    icon: Users,
    title: 'Staff & salary',
    desc: 'Attendance, salary records, advances, payslips, shifts, swaps, time off, overtime, and tasks.',
  },
  {
    icon: BarChart3,
    title: 'Reports & multi-branch',
    desc: '19 built-in business reports (PDF/Excel), day close, and one login for multiple outlets (number depends on plan).',
  },
];

export function Pricing() {
  useEffect(() => {
    document.title = 'Pricing | RestroRaj: Plans coming soon';
    const metaDesc = document.querySelector('meta[name="description"]');
    const previousDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'RestroRaj plans and pricing are being finalised. Book a free demo to explore offline restaurant billing, KOT, QR ordering, stock, staff, khata and multi-branch features.'
      );
    }
    return () => {
      if (metaDesc && previousDesc) {
        metaDesc.setAttribute('content', previousDesc);
      }
    };
  }, []);

  return (
    <div className="pricing-page">
      {/* Hero */}
      <section className="pricing-hero section--dark">
        <div className="container pricing-hero__inner">
          <span className="eyebrow eyebrow--dark">Pricing</span>
          <h1>Simple pricing. The right fit for your restaurant.</h1>
          <p className="pricing-hero__desc">
            Plans and pricing details are currently being finalised. While they are confirmed, you
            can explore RestroRaj and see how it fits your setup in a free demo.
          </p>
          <div className="pricing-hero__actions">
            <Button to="/demo" variant="mint" size="lg">
              Book a Free Demo
              <ArrowRight size={17} aria-hidden="true" />
            </Button>
            <Button to="/features" variant="outline-dark" size="lg">
              Explore all features
            </Button>
          </div>
        </div>
      </section>

      {/* Pricing Availability Panel */}
      <section className="section section--surface" id="pricing-status">
        <div className="container">
          <div className="pricing-panel">
            <div className="pricing-panel__top">
              <span className="pricing-status-badge">
                <Clock size={14} aria-hidden="true" />
                Awaiting confirmation
              </span>
              <h2>Plans and pricing coming soon</h2>
              <p className="pricing-panel__lead">
                Confirmed plans, prices, billing periods, branch limits, and trial details will be
                published here once finalised by DeepQuantica.
              </p>
            </div>

            <div className="pricing-placeholder-grid" aria-label="Details pending owner confirmation">
              <div className="pricing-placeholder-item">
                <span>Plans &amp; Prices</span>
                <strong>[CONFIRM PRICES]</strong>
              </div>
              <div className="pricing-placeholder-item">
                <span>Free Trial Length</span>
                <strong>[CONFIRM TRIAL]</strong>
              </div>
              <div className="pricing-placeholder-item">
                <span>Branch Allowance</span>
                <strong>[DEPENDS ON PLAN]</strong>
              </div>
            </div>

            <div className="pricing-panel__note">
              <Info size={16} aria-hidden="true" />
              <p>
                No unconfirmed rates, discounts, or trial terms are displayed. Per the product
                brief, AI recipe suggestions are offered as a paid add-on once pricing is published.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What You Can Explore */}
      <section className="section" id="included-overview">
        <div className="container">
          <div className="pricing-explore-head">
            <SectionHeading
              eyebrow="What You Can Explore"
              title="Capabilities built into RestroRaj."
              description="Review the core areas covered in the product brief while final plan inclusions are being confirmed."
            />
            <Link to="/features" className="pricing-text-link">
              View full feature breakdown
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="pricing-overview-grid">
            {overviewItems.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="pricing-overview-card">
                  <span className="pricing-overview-icon" aria-hidden="true">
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

      {/* Closing CTA */}
      <CTASection
        eyebrow="Free Demo"
        title="See RestroRaj in action."
        description="Book a free demo to walk through RestroRaj and understand how it works for your restaurant."
        primaryLabel="Book a Free Demo"
        primaryTo="/demo"
        secondaryLabel={null}
      />
    </div>
  );
}
