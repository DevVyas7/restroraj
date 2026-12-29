import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Check,
  WifiOff,
  LayoutGrid,
  QrCode,
  ChefHat,
  Receipt,
  BookOpen,
  Camera,
  Package,
  Users,
  CalendarDays,
  BarChart3,
  Building2,
  Wifi,
  Lock,
} from 'lucide-react';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { CTASection } from '../components/CTASection';
import { FeatureNav } from '../components/features/FeatureNav';
import { FloorSearchPreview } from '../components/features/FloorSearchPreview';
import { KhataLedgerPreview } from '../components/features/KhataLedgerPreview';
import { MenuImportPreview } from '../components/features/MenuImportPreview';
import { BulkTiffinPreview } from '../components/features/BulkTiffinPreview';
import { QRPhoneShowcase } from '../components/showcases/QRPhoneShowcase';
import { KitchenBoardShowcase } from '../components/showcases/KitchenBoardShowcase';
import { BillingReceiptShowcase } from '../components/showcases/BillingReceiptShowcase';
import { InventoryDeductionShowcase } from '../components/showcases/InventoryDeductionShowcase';
import { StaffScheduleShowcase } from '../components/showcases/StaffScheduleShowcase';
import { SalesReportsShowcase } from '../components/showcases/SalesReportsShowcase';
import { MultiBranchHubShowcase } from '../components/showcases/MultiBranchHubShowcase';
import {
  tablesPoints,
  qrPoints,
  kitchenPoints,
  billingPoints,
  khataPoints,
  menuPoints,
  stockPoints,
  staffPoints,
  bulkTiffinPoints,
  controlPoints,
  branchPoints,
} from '../data/featuresPage';
import './Features.css';

gsap.registerPlugin(ScrollTrigger);

function PointList({ items }) {
  return (
    <ul className="feat-points">
      {items.map((pt) => (
        <li key={pt.title} className="feat-point">
          <span className="feat-point__icon" aria-hidden="true">
            <Check size={14} />
          </span>
          <div>
            <div className="feat-point__head">
              <strong>{pt.title}</strong>
              {pt.badge && <span className="feat-badge">{pt.badge}</span>}
            </div>
            <p>{pt.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function PointGrid({ items, cols = 3 }) {
  return (
    <div className={`feat-card-grid feat-card-grid--${cols}`} data-stagger>
      {items.map((pt) => (
        <article key={pt.title} className="feat-mini-card">
          <div className="feat-point__head">
            <h3>{pt.title}</h3>
            {pt.badge && <span className="feat-badge">{pt.badge}</span>}
          </div>
          <p>{pt.text}</p>
        </article>
      ))}
    </div>
  );
}

export function Features() {
  const pageRef = useRef(null);

  useEffect(() => {
    document.title = 'Features — RestroRaj | Restaurant billing & back-office software';
    const metaDesc = document.querySelector('meta[name="description"]');
    const previousDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Explore RestroRaj features: tables and orders, QR menu ordering, kitchen KOT, GST bills with CGST and SGST, khata, stock, staff, bulk orders, tiffin, 19 reports and multi-branch control.'
      );
    }

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.features-hero__inner > *', {
          y: 18,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });

        gsap.utils.toArray('[data-reveal]').forEach((el) => {
          gsap.from(el, {
            y: 22,
            opacity: 0,
            duration: 0.55,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: el, start: 'top 86%', once: true },
          });
        });

        gsap.utils.toArray('[data-stagger]').forEach((group) => {
          gsap.from(group.children, {
            y: 18,
            opacity: 0,
            duration: 0.45,
            stagger: 0.06,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: group, start: 'top 88%', once: true },
          });
        });
      }, pageRef);
      return () => ctx.revert();
    });

    return () => {
      mm.revert();
      if (metaDesc && previousDesc) {
        metaDesc.setAttribute('content', previousDesc);
      }
    };
  }, []);

  return (
    <div ref={pageRef} className="features-page">
      {/* Page Hero */}
      <section className="features-hero section--dark">
        <div className="container features-hero__inner">
          <span className="eyebrow eyebrow--dark">Full Module Reference</span>
          <h1>Every workflow RestroRaj handles, group by group.</h1>
          <p className="features-hero__desc">
            A detailed breakdown of all 11 operational areas—covering floor control, browser QR
            ordering, KOT, billing and printer support, khata, Gujarati/Hindi/English menu photo
            import, stock and supplier purchases, staff payroll records, bulk events, tiffin lists,
            19 reports, and multi-branch permissions.
          </p>
          <div className="features-hero__actions">
            <Button to="/demo" variant="mint" size="lg">
              Book a free demo
              <ArrowRight size={17} aria-hidden="true" />
            </Button>
            <Button href="#offline-vs-online" variant="outline-dark" size="lg">
              Offline vs online list
            </Button>
          </div>
          <ul className="features-hero__facts">
            <li>
              <WifiOff size={14} aria-hidden="true" />
              Daily billing works offline
            </li>
            <li>
              <QrCode size={14} aria-hidden="true" />
              No-app guest QR menu
            </li>
            <li>
              <BarChart3 size={14} aria-hidden="true" />
              19 business reports (PDF/Excel)
            </li>
            <li>
              <Lock size={14} aria-hidden="true" />
              Encrypted device storage
            </li>
          </ul>
        </div>
      </section>

      {/* Sticky Category Jump Navigation */}
      <FeatureNav />

      {/* 1. Tables & Order Management (above-the-fold peek — visible immediately) */}
      <section className="section section--surface feat-anchor" id="tables-orders">
        <div className="container feat-split">
          <div className="feat-copy">
            <span className="eyebrow">
              <LayoutGrid size={14} aria-hidden="true" />
              01 · Tables &amp; Order Management
            </span>
            <h2>Every table, order type, and note under control.</h2>
            <p className="feat-lead">
              Built for full dining rooms, takeaway desks, delivery dispatch, and token-based QSR
              counters—all using the same menu and order workflow.
            </p>
            <div className="feat-chip-row" aria-label="Supported order types">
              <span className="feat-chip">Dine-in tables</span>
              <span className="feat-chip">Takeaway</span>
              <span className="feat-chip">Delivery (fixed / per-km)</span>
              <span className="feat-chip">QSR tokens</span>
            </div>
            <PointList items={tablesPoints} />
          </div>
          <div className="feat-visual">
            <FloorSearchPreview />
          </div>
        </div>
      </section>

      {/* 2. QR Menu & Guest Ordering */}
      <section className="section feat-anchor" id="qr-ordering">
        <div className="container feat-split feat-split--reverse">
          <div className="feat-visual feat-visual--center" data-reveal>
            <QRPhoneShowcase />
          </div>
          <div className="feat-copy" data-reveal>
            <span className="eyebrow">
              <QrCode size={14} aria-hidden="true" />
              02 · QR Menu &amp; Guest Ordering
            </span>
            <h2>Table &amp; counter QR codes with helper fallback.</h2>
            <p className="feat-lead">
              Generate printable QR tents in ready-made designs for each table plus one for the
              counter. Guests browse, order, call staff, or ask to pay with zero app install or
              login—while staff confirm every order before the kitchen sees it.
            </p>
            <div className="feat-rule-strip" aria-label="QR order routing rules">
              <span>1. Browser menu (no app)</span>
              <span aria-hidden="true">→</span>
              <span>2. One helper + fallback</span>
              <span aria-hidden="true">→</span>
              <span>3. Staff confirm first</span>
            </div>
            <PointList items={qrPoints} />
          </div>
        </div>
      </section>

      {/* 3. Kitchen Management */}
      <section className="section section--alt feat-anchor" id="kitchen-management">
        <div className="container">
          <div data-reveal>
            <SectionHeading
              eyebrow="03 · Kitchen Management"
              title="Keep cooks focused with colour-coded waiting times."
              description="Track every confirmed ticket in one kitchen view, combine items still to cook, print KOTs, and notify helpers as soon as dishes are ready."
              align="center"
            />
          </div>
          <div className="feat-block" data-reveal>
            <KitchenBoardShowcase />
          </div>
          <div className="feat-block-sm">
            <PointGrid items={kitchenPoints} cols={3} />
          </div>
        </div>
      </section>

      {/* 4. GST Billing & Payments */}
      <section className="section section--surface feat-anchor" id="billing-payments">
        <div className="container feat-split">
          <div className="feat-copy" data-reveal>
            <span className="eyebrow">
              <Receipt size={14} aria-hidden="true" />
              04 · GST Billing &amp; Payments
            </span>
            <h2>GST bills with CGST and SGST, split payments, and printing.</h2>
            <p className="feat-lead">
              Print thermal or A4 bills, display a UPI QR code on the bill, record cash, UPI,
              card, split, or part payments, and share bill PDFs on WhatsApp where configured.
            </p>
            <PointList items={billingPoints} />
            <div className="feat-spec-table-wrap">
              <table className="feat-spec-table">
                <thead>
                  <tr>
                    <th>Output</th>
                    <th>Supported Setup</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>80 mm &amp; 56/58 mm thermal</strong></td>
                    <td>Bluetooth on Android; installed printers on Windows</td>
                  </tr>
                  <tr>
                    <td><strong>A4 bill format</strong></td>
                    <td>Standard office printers (Windows)</td>
                  </tr>
                  <tr>
                    <td><strong>WhatsApp PDF sharing</strong></td>
                    <td>Sends from restaurant’s own number via linked Windows PC</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="feat-visual" data-reveal>
            <BillingReceiptShowcase />
          </div>
        </div>
      </section>

      {/* 5. Khata, Customers & Loyalty */}
      <section className="section feat-anchor" id="khata-loyalty">
        <div className="container feat-split feat-split--reverse">
          <div className="feat-visual" data-reveal>
            <KhataLedgerPreview />
          </div>
          <div className="feat-copy" data-reveal>
            <span className="eyebrow">
              <BookOpen size={14} aria-hidden="true" />
              05 · Khata, Customers &amp; Loyalty
            </span>
            <h2>Turn paper credit books and repeat visits into clear records.</h2>
            <p className="feat-lead">
              Keep credit customers, pending balances, special dates, coupons, happy hours, and
              loyalty points connected to the same customer profile.
            </p>
            <PointList items={khataPoints} />
          </div>
        </div>
      </section>

      {/* 6. Menu Management */}
      <section className="section section--alt feat-anchor" id="menu-management">
        <div className="container feat-split">
          <div className="feat-copy" data-reveal>
            <span className="eyebrow">
              <Camera size={14} aria-hidden="true" />
              06 · Menu Management
            </span>
            <h2>Import your menu from a photo in Gujarati, Hindi, or English.</h2>
            <p className="feat-lead">
              Review every extracted item before saving, organize veg/non-veg/egg marks and tags,
              and update prices in bulk—now or at a planned time—with undo.
            </p>
            <PointList items={menuPoints} />
          </div>
          <div className="feat-visual" data-reveal>
            <MenuImportPreview />
          </div>
        </div>
      </section>

      {/* 7. Inventory, Recipes & Purchases */}
      <section className="section section--surface feat-anchor" id="stock-purchases">
        <div className="container feat-split feat-split--reverse">
          <div className="feat-visual" data-reveal>
            <InventoryDeductionShowcase />
          </div>
          <div className="feat-copy" data-reveal>
            <span className="eyebrow">
              <Package size={14} aria-hidden="true" />
              07 · Inventory, Recipes &amp; Purchases
            </span>
            <h2>Stock tied directly to recipes, suppliers, and purchases.</h2>
            <p className="feat-lead">
              Reduce stock by recipe with each sale, spot low-stock items early, capture supplier
              purchases from bill photos, and track dues, returns, and purchase orders.
            </p>
            <PointList items={stockPoints} />
          </div>
        </div>
      </section>

      {/* 8. Staff & Salary Management */}
      <section className="section feat-anchor" id="staff-management">
        <div className="container feat-split">
          <div className="feat-copy" data-reveal>
            <span className="eyebrow">
              <Users size={14} aria-hidden="true" />
              08 · Staff &amp; Salary Management
            </span>
            <h2>Attendance, shifts, advances, payslips, and daily tasks.</h2>
            <p className="feat-lead">
              Manage your kitchen and floor team from clock-in to salary day—including shift swaps,
              time off, overtime, tasks, and owner/staff food entries.
            </p>
            <PointList items={staffPoints} />
          </div>
          <div className="feat-visual" data-reveal>
            <StaffScheduleShowcase />
          </div>
        </div>
      </section>

      {/* 9. Bulk Orders & Tiffin Management */}
      <section className="section section--alt feat-anchor" id="bulk-tiffin">
        <div className="container feat-split feat-split--reverse">
          <div className="feat-visual" data-reveal>
            <BulkTiffinPreview />
          </div>
          <div className="feat-copy" data-reveal>
            <span className="eyebrow">
              <CalendarDays size={14} aria-hidden="true" />
              09 · Bulk Orders &amp; Tiffin Management
            </span>
            <h2>From event quotations to daily lunch and dinner lists.</h2>
            <p className="feat-lead">
              Run catering inquiries, advances, kitchen prep lists, and final event bills
              alongside recurring tiffin customers, plans, and meal dispatch sheets.
            </p>
            <PointList items={bulkTiffinPoints} />
          </div>
        </div>
      </section>

      {/* 10. Reports & Business Control */}
      <section className="section section--surface feat-anchor" id="reports-control">
        <div className="container">
          <div data-reveal>
            <SectionHeading
              eyebrow="10 · Reports &amp; Business Control"
              title="19 business reports, blind stock count, and job permissions."
              description="Export detailed reports to PDF or Excel, reconcile counted cash at day close, and restrict sales visibility by role with activity logs, two-step login, and encrypted device storage."
              align="center"
            />
            <div className="feat-chip-row feat-chip-row--center" aria-label="Sample report categories">
              <span className="feat-chip">Sales</span>
              <span className="feat-chip">Best sellers</span>
              <span className="feat-chip">Staff</span>
              <span className="feat-chip">Cancellations</span>
              <span className="feat-chip">Expenses</span>
              <span className="feat-chip">Stock</span>
              <span className="feat-chip">+13 more (PDF / Excel)</span>
            </div>
          </div>
          <div className="feat-block" data-reveal>
            <SalesReportsShowcase />
          </div>
          <div className="feat-block-sm">
            <PointGrid items={controlPoints} cols={4} />
          </div>
        </div>
      </section>

      {/* 11. Multi-Branch Management */}
      <section className="section feat-anchor" id="multi-branch">
        <div className="container">
          <div data-reveal>
            <SectionHeading
              eyebrow="11 · Multi-Branch Management"
              title="Separate operations for each outlet. One login for the owner."
              description="Switch between branches or review them together while keeping staff, stock, bills, and permissions cleanly separated by outlet."
              align="center"
            />
          </div>
          <div className="feat-block" data-reveal>
            <MultiBranchHubShowcase />
          </div>
          <div className="feat-block-sm">
            <PointGrid items={branchPoints} cols={3} />
          </div>
        </div>
      </section>

      {/* Honest Offline vs Online Reference Matrix */}
      <section className="section section--alt feat-anchor offline-note-band" id="offline-vs-online">
        <div className="container">
          <div data-reveal>
            <SectionHeading
              eyebrow="Connectivity Reference"
              title="What works offline vs what needs internet."
              description="A clear split so your team knows exactly which workflows keep running without internet and which require connectivity."
              align="center"
            />
          </div>
          <div className="offline-matrix" data-reveal>
            <div className="offline-matrix__col">
              <div className="offline-matrix__head offline-matrix__head--offline">
                <WifiOff size={16} aria-hidden="true" />
                <h3>Works offline (daily work)</h3>
              </div>
              <ul>
                <li><Check size={14} aria-hidden="true" /><span>Taking orders</span></li>
                <li><Check size={14} aria-hidden="true" /><span>Creating &amp; printing bills</span></li>
                <li><Check size={14} aria-hidden="true" /><span>Recording payments</span></li>
                <li><Check size={14} aria-hidden="true" /><span>Khata ledger entries</span></li>
              </ul>
            </div>
            <div className="offline-matrix__col">
              <div className="offline-matrix__head offline-matrix__head--online">
                <Wifi size={16} aria-hidden="true" />
                <h3>Needs an internet connection</h3>
              </div>
              <ul>
                <li><Check size={14} aria-hidden="true" /><span>Guest QR ordering</span></li>
                <li><Check size={14} aria-hidden="true" /><span>Merging tables &amp; reservations</span></li>
                <li><Check size={14} aria-hidden="true" /><span>Part payments</span></li>
                <li><Check size={14} aria-hidden="true" /><span>Staff shifts &amp; day close</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <CTASection
        eyebrow="Free Personalized Walkthrough"
        title="See RestroRaj with your own menu."
        description="Send us a photo of your menu and we will show you how it works—covering orders, KOT, GST bills, stock, staff, khata, and any module you want to inspect."
      />
    </div>
  );
}
