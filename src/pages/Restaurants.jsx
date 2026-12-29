import React, { useEffect } from 'react';
import {
  ArrowRight,
  Check,
  ChefHat,
  Receipt,
  Printer,
  Split,
  Clock,
  Info,
} from 'lucide-react';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { CTASection } from '../components/CTASection';
import { FloorSearchPreview } from '../components/features/FloorSearchPreview';
import { KitchenBoardShowcase } from '../components/showcases/KitchenBoardShowcase';
import { QRPhoneShowcase } from '../components/showcases/QRPhoneShowcase';
import './Restaurants.css';

const workflowSteps = [
  {
    num: '01',
    title: 'Seat guests & manage table statuses',
    desc: 'Check free and reserved tables at a glance, seat incoming parties, and keep dining room status clear for hosts and captains.',
  },
  {
    num: '02',
    title: 'Take dine-in orders & send to kitchen',
    desc: 'Enter orders quickly with sizes, add-ons, and kitchen notes—or confirm guest QR requests before forwarding them to the kitchen.',
  },
  {
    num: '03',
    title: 'Track preparation via screen or KOT',
    desc: 'Follow active orders on a kitchen screen coloured by waiting time or through printed KOT slips, with helper alerts when food is ready.',
  },
  {
    num: '04',
    title: 'Generate the bill & collect payment',
    desc: 'Print GST bills with CGST and SGST on thermal or A4 printers, accept cash, UPI, or card, and handle split or part payments cleanly.',
  },
];

const floorStates = [
  { state: 'Free', cls: 'free', meaning: 'Clean and ready to seat the next table.' },
  { state: 'Running', cls: 'running', meaning: 'Active dine-in order currently in progress.' },
  { state: 'Food ready', cls: 'ready', meaning: 'Dishes ready for the helper to pick up.' },
  { state: 'Bill printed', cls: 'printed', meaning: 'Bill generated and waiting for payment.' },
  { state: 'Help called', cls: 'help', meaning: 'Guest requested staff assistance via table QR.' },
  { state: 'Reserved', cls: 'reserved', meaning: 'Held ahead for an upcoming booking.' },
];

const billingPoints = [
  {
    icon: Receipt,
    title: 'GST bills with CGST & SGST',
    desc: 'Itemized dining-room bills displaying clear CGST and SGST breakdowns.',
  },
  {
    icon: Check,
    title: 'Cash, UPI & card recording',
    desc: 'Record everyday payment modes cleanly alongside UPI QR display on the bill.',
  },
  {
    icon: Split,
    title: 'Split & part payments',
    desc: 'Handle shared table bills across guests or settle amounts in parts.',
  },
  {
    icon: Printer,
    title: 'Thermal & A4 printing',
    desc: '80 mm and 56/58 mm thermal (Bluetooth on Android, installed on Windows) and A4.',
  },
];

const guestSteps = [
  'Guest scans the printed QR code placed on their dining table.',
  'Your menu opens directly in the phone browser—no app install or login needed.',
  'Guest places an order, calls staff, or asks for the bill from the table.',
  'Each order alerts one helper first, and moves to the next helper if nobody responds.',
  'Staff confirm the order before it is forwarded to the kitchen.',
];

export function Restaurants() {
  useEffect(() => {
    document.title = 'RestroRaj for Restaurants | Tables, KOT, Reservations & QR Menu';
    const metaDesc = document.querySelector('meta[name="description"]');
    const previousDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Restaurant billing and floor management with live table states, KOT, merge and split tables, reservations, QR guest ordering, and GST bills with CGST and SGST.'
      );
    }
    return () => {
      if (metaDesc && previousDesc) {
        metaDesc.setAttribute('content', previousDesc);
      }
    };
  }, []);

  return (
    <div className="rest-page">
      {/* B. Hero */}
      <section className="rest-hero section--dark">
        <div className="container rest-hero__grid">
          <div className="rest-hero__content">
            <span className="eyebrow eyebrow--dark">For Full-Service Restaurants</span>
            <h1>Every table, every order, under control.</h1>
            <p className="rest-hero__desc">
              Manage dining-room tables, coordinate your kitchen with KOTs, handle billing, and
              serve guests through a no-app QR menu—built for busy dine-in service in India.
            </p>
            <div className="rest-hero__actions">
              <Button to="/demo" variant="mint" size="lg">
                Book a Free Demo
                <ArrowRight size={17} aria-hidden="true" />
              </Button>
              <Button to="/features" variant="outline-dark" size="lg">
                Explore Restaurant Features
              </Button>
            </div>
          </div>

          <div className="rest-hero__visual">
            <FloorSearchPreview />
          </div>
        </div>
      </section>

      {/* C. Restaurant Operations Overview */}
      <section className="section section--surface" id="workflow">
        <div className="container">
          <SectionHeading
            eyebrow="Dine-In Service Flow"
            title="Four calm steps from seating to settled table."
            description="Keep hosts, captains, kitchen staff, and cashiers aligned across every shift."
            align="center"
          />

          <div className="rest-steps-grid">
            {workflowSteps.map((step) => (
              <article key={step.num} className="rest-step-card">
                <span className="rest-step-num tabular-nums">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* D. Tables That Stay Organised */}
      <section className="section" id="tables">
        <div className="container rest-split">
          <div className="rest-copy">
            <span className="eyebrow">Table &amp; Floor Control</span>
            <h2>Tables that stay organised during peak dinner rush.</h2>
            <p className="rest-lead">
              A clear live view of your dining floor stops double-seated tables, missed orders, and
              confused handoffs between captains and the cashier.
            </p>
            <ul className="rest-checklist">
              <li>
                <span className="rest-check" aria-hidden="true"><Check size={14} /></span>
                <span>Live table statuses across free, running, food ready, bill printed, help called, and reserved.</span>
              </li>
              <li>
                <span className="rest-check" aria-hidden="true"><Check size={14} /></span>
                <span>Dine-in, takeaway, and delivery orders in the same app, with fixed or per-km delivery charges.</span>
              </li>
              <li>
                <span className="rest-check" aria-hidden="true"><Check size={14} /></span>
                <span>Table reservations and merge/split tables with a preview and undo before committing changes.</span>
              </li>
              <li>
                <span className="rest-check" aria-hidden="true"><Check size={14} /></span>
                <span>Fast menu search by initials—for example, typing &ldquo;pbm&rdquo; finds Paneer Butter Masala—with sizes, add-ons, and kitchen notes.</span>
              </li>
            </ul>
          </div>

          <div className="rest-legend-card" aria-label="Dining room table status guide">
            <div className="rest-legend-card__head">
              <h3>Six live floor states at a glance</h3>
              <span className="rest-tag">Floor guide</span>
            </div>
            <ul className="rest-legend-list">
              {floorStates.map((item) => (
                <li key={item.state}>
                  <span className={`rest-state-dot rest-state-dot--${item.cls}`} aria-hidden="true" />
                  <div>
                    <strong>{item.state}</strong>
                    <span>{item.meaning}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* E. Kitchen Coordination with KOT */}
      <section className="section section--alt" id="kitchen">
        <div className="container">
          <SectionHeading
            eyebrow="Kitchen &amp; KOT"
            title="Keep cooks moving with clear waiting times and KOTs."
            description="Give your kitchen one organized view of every confirmed ticket so dishes reach tables hot and on time."
            align="center"
          />

          <div className="rest-block">
            <KitchenBoardShowcase />
          </div>

          <div className="rest-mini-grid">
            <article className="rest-mini-card">
              <Clock size={18} aria-hidden="true" />
              <h3>Waiting-time indicators</h3>
              <p>Kitchen screen entries are coloured by waiting time so delayed orders stand out immediately.</p>
            </article>
            <article className="rest-mini-card">
              <ChefHat size={18} aria-hidden="true" />
              <h3>Combined prep list</h3>
              <p>See one combined list of everything still to cook across active dining-room tickets.</p>
            </article>
            <article className="rest-mini-card">
              <Printer size={18} aria-hidden="true" />
              <h3>KOT printing &amp; ready alerts</h3>
              <p>Print KOTs for kitchen stations and notify helpers when food is ready for pickup.</p>
            </article>
          </div>
        </div>
      </section>

      {/* F. QR Ordering for Guests */}
      <section className="section section--surface" id="qr-menu">
        <div className="container rest-split rest-split--reverse">
          <div className="rest-visual-center">
            <QRPhoneShowcase />
          </div>

          <div className="rest-copy">
            <span className="eyebrow">Table QR Menu</span>
            <h2>Let guests browse and order without losing staff control.</h2>
            <p className="rest-lead">
              Place ready-made printable QR codes on every table. Guests order at their own pace
              with nothing to install, while your team reviews every order before it goes to the
              kitchen.
            </p>
            <ol className="rest-numbered-list">
              {guestSteps.map((text, idx) => (
                <li key={text}>
                  <span className="rest-num-pill tabular-nums">{idx + 1}</span>
                  <span>{text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* G. Restaurant Billing */}
      <section className="section" id="billing">
        <div className="container">
          <SectionHeading
            eyebrow="Restaurant Billing"
            title="Smooth table checkout for families, groups, and regulars."
            description="Print crisp bills and record common dining-room payment modes without holding up the counter."
          />

          <div className="rest-billing-grid">
            {billingPoints.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rest-billing-card">
                  <span className="rest-billing-icon" aria-hidden="true">
                    <Icon size={19} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              );
            })}
          </div>

          <div className="rest-note">
            <Info size={16} aria-hidden="true" />
            <p>
              Daily orders, bills, printing, payments, and khata continue working offline. Guest QR
              orders, merging tables, reservations, and part payments require an internet
              connection.
            </p>
          </div>
        </div>
      </section>

      {/* H. Closing CTA */}
      <CTASection
        eyebrow="Free Demo"
        title="See RestroRaj with your own restaurant menu."
        description="Send us a photo of your menu and book a free walkthrough tailored to your dining room."
        primaryLabel="Book a Free Demo"
        primaryTo="/demo"
        secondaryLabel={null}
      />
    </div>
  );
}
